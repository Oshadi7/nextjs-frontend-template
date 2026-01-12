"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function SideNav() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    gsap.from(".side-nav", {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    const handleScroll = () => {
      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActive(item.label);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50">
      <div className="glass rounded-2xl px-4 py-6 flex flex-col gap-6 h-100 w-50 items-center justify-center hidden md:flex">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`
              text-lg transition
              ${
                active === item.label
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }
            `}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
