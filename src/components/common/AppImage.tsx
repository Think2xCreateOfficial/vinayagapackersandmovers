"use client";

import { useState, type ReactEventHandler } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { logClientError } from "@/lib/error-handling/logger";

export interface AppImageProps extends Omit<ImageProps, "alt"> {
  alt: string;
  compactFallback?: boolean;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

/**
 * Centralized static-safe image wrapper for Zoho Catalyst Slate & Vercel deployments.
 * Serves optimized static assets directly without `/_next/image` runtime dependency
 * and displays a branded, layout-stable fallback UI if an asset fails to load.
 */
export function AppImage({
  src,
  alt,
  fill,
  width,
  height,
  priority,
  loading,
  unoptimized = true,
  compactFallback = false,
  fallbackLabel = "Sorry, this image is temporarily unavailable.",
  fallbackClassName = "",
  className = "",
  onError,
  ...rest
}: AppImageProps) {
  const srcKey = typeof src === "string" ? src : "static-image";
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === srcKey;

  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    logClientError({
      category: "IMAGE_LOAD",
      error: new Error("Failed to load visual asset"),
      context: { assetPath: srcKey },
    });
    setFailedSrc(srcKey);
    onError?.(event);
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        style={!fill && width && height ? { width, height } : undefined}
        className={`${
          fill ? "absolute inset-0" : "inline-flex"
        } flex flex-col items-center justify-center gap-1.5 bg-[#EAF3F7] text-[#30234F] text-center p-3 select-none ${fallbackClassName}`}
      >
        <ImageOff
          className={`${compactFallback ? "w-4 h-4" : "w-6 h-6"} text-[#246B79] shrink-0`}
          aria-hidden="true"
        />
        {!compactFallback && (
          <span className="text-xs font-semibold leading-snug max-w-[220px]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? undefined : (loading ?? "lazy")}
      unoptimized={unoptimized}
      className={className}
      onError={handleError}
      {...rest}
    />
  );
}
