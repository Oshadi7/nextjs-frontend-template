"use client";

import { useReveal } from "../hooks/useReveal";

export default function AboutSection() {
  useReveal(".about-reveal");

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">About Me</h2>
      <p className="text-gray-600 leading-relaxed">
        I am a passionate developer focused on building clean, user-friendly
        digital products. This template is designed to be simple, fast, and
        easy to customize.
      </p>
    </section>
  );
}
