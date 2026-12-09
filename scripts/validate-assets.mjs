import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");

const ASSET_REF_REGEX =
  /["'`]((?:\/images\/[^"'`\s]+)|(?:\/(?:favicon\.(?:ico|svg)|icon-\d+x\d+\.png|apple-touch-icon\.png|android-chrome-\d+x\d+\.png|site\.webmanifest)))["'`]/g;

function walkFiles(dir, filterFn) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, filterFn));
    } else if (!filterFn || filterFn(full)) {
      out.push(full);
    }
  }
  return out;
}

function verifyExactCasePath(baseDir, relWebPath) {
  const parts = relWebPath.replace(/^\//, "").split("/").filter(Boolean);
  let cursor = baseDir;
  for (const segment of parts) {
    if (!fs.existsSync(cursor)) return { exists: false, caseMismatch: false };
    const entries = fs.readdirSync(cursor);
    if (!entries.includes(segment)) {
      const ciMatch = entries.find((e) => e.toLowerCase() === segment.toLowerCase());
      return {
        exists: Boolean(ciMatch),
        caseMismatch: Boolean(ciMatch),
        actualSegment: ciMatch,
      };
    }
    cursor = path.join(cursor, segment);
  }
  return { exists: fs.existsSync(cursor) && fs.statSync(cursor).isFile(), caseMismatch: false };
}

function detectFormat(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length === 0) return "EMPTY";
  if (buf[0] === 0xff && buf[1] === 0xd8) return "JPEG";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "PNG";
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "WEBP";
  }
  if (buf[0] === 0x00 && buf[1] === 0x00 && buf[2] === 0x01 && buf[3] === 0x00) return "ICO";
  const headText = buf.subarray(0, 300).toString("utf8").trimStart();
  if (headText.startsWith("<svg") || headText.startsWith("<?xml")) return "SVG";
  if (filePath.endsWith(".webmanifest")) return "JSON";
  return "UNKNOWN";
}

function expectedFormatForExt(ext) {
  switch (ext.toLowerCase()) {
    case ".webp":
      return "WEBP";
    case ".png":
      return "PNG";
    case ".jpg":
    case ".jpeg":
      return "JPEG";
    case ".svg":
      return "SVG";
    case ".ico":
      return "ICO";
    case ".webmanifest":
      return "JSON";
    default:
      return "UNKNOWN";
  }
}

const sourceFiles = walkFiles(SRC_DIR, (f) => /\.(ts|tsx)$/.test(f));
const references = new Map();

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(ASSET_REF_REGEX)) {
    const assetPath = match[1];
    if (!references.has(assetPath)) references.set(assetPath, []);
    references.get(assetPath).push(path.relative(ROOT, file));
  }
}

let hasError = false;
console.log("=== Asset Reference Verification ===");
for (const [assetPath, usedIn] of [...references.entries()].sort()) {
  const check = verifyExactCasePath(PUBLIC_DIR, assetPath);
  if (!check.exists) {
    hasError = true;
    console.error(`MISSING: ${assetPath} (referenced in ${usedIn.join(", ")})`);
    continue;
  }
  if (check.caseMismatch) {
    hasError = true;
    console.error(`CASE MISMATCH: ${assetPath} vs disk segment "${check.actualSegment}"`);
    continue;
  }
  const diskPath = path.join(PUBLIC_DIR, assetPath.replace(/^\//, ""));
  const actualFmt = detectFormat(diskPath);
  const expectedFmt = expectedFormatForExt(path.extname(diskPath));
  if (actualFmt !== expectedFmt) {
    hasError = true;
    console.error(`FORMAT MISMATCH: ${assetPath} is ${actualFmt}, expected ${expectedFmt}`);
    continue;
  }
  const kb = (fs.statSync(diskPath).size / 1024).toFixed(1);
  console.log(`OK  ${assetPath} [${actualFmt}, ${kb} KB] (${usedIn.length} ref)`);
}

console.log("\n=== Public Directory Scan (Duplicates / Unreferenced) ===");
const publicFiles = walkFiles(PUBLIC_DIR);
const hashes = new Map();
for (const file of publicFiles) {
  const webPath = "/" + path.relative(PUBLIC_DIR, file).replace(/\\/g, "/");
  const digest = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  if (!hashes.has(digest)) hashes.set(digest, []);
  hashes.get(digest).push(webPath);
  if (!references.has(webPath)) {
    console.warn(`UNREFERENCED ASSET: ${webPath}`);
  }
}

for (const [, paths] of hashes) {
  if (paths.length > 1) {
    console.warn(`DUPLICATE BINARY CONTENT: ${paths.join(" == ")}`);
  }
}

if (hasError) {
  console.error("\nAsset validation FAILED.");
  process.exit(1);
}
console.log(`\nAsset validation PASSED (${references.size} referenced assets verified).`);
