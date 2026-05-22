"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.1,
    });

    const update = (time) => {
      lenis.raf(time);
      requestAnimationFrame(update);
    };

    lenis.on("scroll", ScrollTrigger.update);
    requestAnimationFrame(update);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
