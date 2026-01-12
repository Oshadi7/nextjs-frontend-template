"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { portfolioConfig } from "../config/portfolio";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content", {
        opacity: 0,
        scale: 0.95,
        y: 40,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".hero-item", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.3,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-end px-6 overflow-hidden"
    >
      {/* FULL SCREEN BACKGROUND */}
      <div className="absolute inset-0 -z-10 m-8">
        <Image
          src={portfolioConfig.heroBackground}
          alt="Hero background"
          fill
          priority
          className="object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* HERO CONTENT (BOTTOM LEFT) */}
      <div className="hero-content rounded-3xl p-8 md:p-22">
        <h1 className="hero-item text-3xl md:text-4xl font-bold text-white">
          {portfolioConfig.name}
        </h1>

        <p className="hero-item mt-2 text-lg text-gray-200">
          {portfolioConfig.role}
        </p>

        <p className="hero-item mt-1 text-sm text-gray-300">
          {portfolioConfig.tagline}
        </p>

        <div className="hero-item flex gap-3 mt-4">
          <a
            href="#projects"
            className="px-4 py-2 rounded-md bg-white/20 text-white text-sm hover:bg-white/30 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-4 py-2 rounded-md border border-white/30 text-white text-sm hover:bg-white/10 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
