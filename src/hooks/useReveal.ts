"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useReveal(
  selector: string,
  options?: gsap.TweenVars
) {
  useEffect(() => {
    gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        ...options,
      });
    });
  }, [selector, options]);
}
