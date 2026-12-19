"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  from = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "up" | "left" | "right" | "zoom";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal reveal-${from} ${className}`}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ---------- Top scroll progress bar ---------- */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-brand via-accent-cyan to-accent-green"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}

/* ---------- Cursor spotlight (desktop only) ---------- */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
        el.style.opacity = "1";
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden />;
}

/* ---------- Typewriter ---------- */
export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setTxt(w.slice(0, txt.length + 1));
          if (txt.length + 1 === w.length) setTimeout(() => setDel(true), 1400);
        } else {
          setTxt(w.slice(0, txt.length - 1));
          if (txt.length - 1 === 0) {
            setDel(false);
            setI((n) => n + 1);
          }
        }
      },
      del ? 40 : 85
    );
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return (
    <span className="font-mono text-accent-cyan">
      {txt}
      <span className="caret">|</span>
    </span>
  );
}

/* ---------- Animated counter ("4+", "100%", "5th") ---------- */
export function Counter({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const k = Math.min((t - start) / dur, 1);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return (
    <b ref={ref} className="text-4xl leading-tight text-gradient">
      {n}
      {suffix}
    </b>
  );
}

/* ---------- 3D tilt card ---------- */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className={`tilt ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Nav with active-section highlight ---------- */
export function Nav({ items }: { items: string[] }) {
  const [active, setActive] = useState(items[0].toLowerCase());
  const [open, setOpen] = useState(false);

  // highlight the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // lock page scroll while the mobile menu is open, close on Esc / desktop resize
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const bar = "absolute left-0 h-[2px] w-5 rounded bg-white transition-all duration-300";

  return (
    <>
      {/* Desktop pill nav */}
      <nav className="hidden gap-1 rounded-full border border-line bg-card/60 p-1 backdrop-blur md:flex">
        {items.map((n) => (
          <a
            key={n}
            href={`#${n.toLowerCase()}`}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition duration-300 ${
              active === n.toLowerCase()
                ? "bg-brand text-white shadow-glow"
                : "text-muted hover:bg-white/10 hover:text-white"
            }`}
          >
            {n}
          </a>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-card/70 transition active:scale-95 md:hidden"
      >
        <span className="relative block h-5 w-5">
          <span className={`${bar} ${open ? "top-[9px] rotate-45" : "top-[3px]"}`} />
          <span className={`${bar} top-[9px] ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`${bar} ${open ? "top-[9px] -rotate-45" : "top-[15px]"}`} />
        </span>
      </button>

      {/* Mobile menu: backdrop + sliding panel */}
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-full h-[100dvh] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden
      />
      <div
        id="mobile-menu"
        className={`absolute inset-x-3 top-full mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-line bg-card/95 p-3 shadow-glow backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {items.map((n, i) => {
            const on = active === n.toLowerCase();
            return (
              <li
                key={n}
                style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}
                className={`transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              >
                <a
                  href={`#${n.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-base font-medium transition active:scale-[.98] ${
                    on ? "bg-brand/20 text-white" : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <span className="font-mono text-[11px] text-accent-cyan">0{i + 1}</span>
                  <span className="flex-1">{n}</span>
                  {on && <span className="h-2 w-2 rounded-full bg-accent-green" />}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-brand font-semibold text-white transition active:scale-[.98]"
        >
          Let&apos;s Connect →
        </a>
      </div>
    </>
  );
}

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full border border-line bg-card/80 text-lg backdrop-blur transition duration-300 hover:bg-brand hover:text-white ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      ↑
    </a>
  );
}
