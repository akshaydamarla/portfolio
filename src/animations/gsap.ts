"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.82, overwrite: "auto" });
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });
  registered = true;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
