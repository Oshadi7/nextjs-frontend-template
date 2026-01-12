import { siteConfig } from "../config/site";
import gsap from "gsap";

export function animate(el: string, vars: gsap.TweenVars) {
  if (!siteConfig.animation.enabled) return;

  gsap.from(el, {
    duration: siteConfig.animation.duration,
    stagger: siteConfig.animation.stagger,
    ...vars,
  });
}
