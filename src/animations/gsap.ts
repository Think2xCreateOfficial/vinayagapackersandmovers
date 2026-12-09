"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let pluginsRegistered = false;

export function registerGsapPlugins() {
  if (typeof window !== "undefined" && !pluginsRegistered) {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    pluginsRegistered = true;
  }
}

export { gsap, ScrollTrigger, useGSAP };
