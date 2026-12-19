"use client";

import { useEffect, useRef, useState } from "react";

const nav = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

export default function SiteNavigation() {
  const linksRef = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [active, setActive] = useState("home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const link = linksRef.current[active];
      if (link) setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [active]);

  return (
    <header className="sticky top-0 z-50 flex flex-col items-center gap-2 border-b border-line bg-bg/90 px-3 py-2 backdrop-blur-xl sm:flex-row sm:gap-4 sm:px-6 sm:py-3">
      <nav
        aria-label="Main navigation"
        className="relative flex min-w-0 w-full max-w-full gap-1 overflow-x-auto rounded-full border border-line p-1 sm:w-auto"
      >
        <span
          aria-hidden="true"
          className="nav-active-indicator"
          style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
        />
        {nav.map((item) => {
          const id = item.toLowerCase();
          return (
            <a
              key={item}
              ref={(element) => {
                linksRef.current[id] = element;
              }}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setActive(id)}
              className={`relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition-colors hover:text-white sm:px-3.5 sm:text-sm ${
                active === id ? "text-white" : "text-muted"
              }`}
            >
              {item}
            </a>
          );
        })}
      </nav>
      <a href="#contact" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition hover:-translate-y-px hover:bg-brand-dark">
        Let&apos;s Connect
      </a>
    </header>
  );
}
