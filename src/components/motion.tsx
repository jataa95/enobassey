"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import Lenis from "lenis";

/** Inertial smooth scrolling. Skipped for reduced motion and touch (native momentum is better there). */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.2, anchors: { offset: -24 }, autoRaf: true });
    const html = document.documentElement;
    const sync = () => {
      if (html.classList.contains("locked") || html.classList.contains("preloading")) lenis.stop();
      else lenis.start();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}

export function useInView<T extends Element>(threshold = 0.2, once = true, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once, rootMargin]);
  return [ref, inView] as const;
}

export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  style,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return (
    <Tag ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ ...style, "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** A muted looping film that only downloads and plays while on screen. */
export function Film({ src, poster, label, className = "", hoverOnly = false }: { src: string; poster: string; label: string; className?: string; hoverOnly?: boolean }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Films that only show on hover are never fetched on touch screens.
    if (hoverOnly && !window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          if (!reduce) v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [hoverOnly]);
  return (
    <video
      ref={ref}
      className={`film ${className}`}
      poster={poster}
      src={armed ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}

/** Scroll progress (0 → 1) of an element travelling through the viewport. Writes to a CSS var, no re-renders. */
export function useScrollVar<T extends HTMLElement>(name = "--p") {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty(name, p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [name]);
  return ref;
}

/** Desktop-only cursor: a soft dot that grows into a labelled disc over [data-cursor] targets. */
export function Cursor() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2,
      y = innerHeight / 2,
      cx = x,
      cy = y,
      raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as Element | null)?.closest?.("[data-cursor]");
      el.classList.toggle("is-big", !!t);
      setLabel(t?.getAttribute("data-cursor") ?? "");
      el.classList.add("is-on");
    };
    const leave = () => el.classList.remove("is-on");
    loop();
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}

/** One-time intro: a primed canvas with the studio's own words, wiped away like a brushstroke. */
export function Preloader() {
  const [state, setState] = useState<"show" | "leave" | "gone">("show");
  useEffect(() => {
    const html = document.documentElement;
    // Returning visitors never get the "preloading" class, and CSS keeps the overlay hidden.
    if (!html.classList.contains("preloading")) return;
    const t1 = setTimeout(() => setState("leave"), 1900);
    const t2 = setTimeout(() => {
      setState("gone");
      html.classList.remove("preloading");
      try {
        sessionStorage.setItem("eno-intro", "1");
      } catch {}
    }, 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (state === "gone") return null;
  return (
    <div className={`preloader ${state === "leave" ? "is-leaving" : ""}`} aria-hidden="true">
      <p className="preloader__line">
        <span>From blank canvas</span>
        <em>to masterpiece.</em>
      </p>
      <span className="preloader__sig">Eno Bassey</span>
    </div>
  );
}
