"use client";

import { useEffect } from "react";
import { animate } from "framer-motion";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = document.querySelectorAll<HTMLElement>("main > section");
    const animations: Array<{ stop: () => void }> = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const delay = Number(element.dataset.revealDelay || 0);
            animations.push(
              animate(
                element,
                { opacity: [0, 1], translate: ["0 24px", "0 0px"] },
                {
                  duration: 0.65,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                },
              ),
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    sections.forEach((section) => {
      if (section.id !== "home") {
        section.classList.add("scroll-reveal");
        section.dataset.revealDelay = "0";
        observer.observe(section);
      }

      const revealables = section.querySelectorAll<HTMLElement>(
        "h2, h3, .portrait-frame, article, .rounded-xl.border",
      );
      revealables.forEach((element, index) => {
        element.classList.add("scroll-reveal");
        element.dataset.revealDelay = String(Math.min(index * 0.06, 0.36));
        observer.observe(element);
      });
    });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.stop());
    };
  }, []);

  return null;
}
