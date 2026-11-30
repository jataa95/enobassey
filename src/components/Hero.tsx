"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { exhibitions, site, works } from "@/content/site";

const SLIDE_MS = 4200;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % works.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [paused]);

  // Gentle tilt + parallax that follows the pointer (desktop) and scroll (everyone).
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const set = (mx: number, my: number) => {
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
    };
    const scroll = () => el.style.setProperty("--sy", Math.min(1, scrollY / innerHeight).toFixed(3));
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const w = works[i];
  const show = exhibitions[0];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={stage}>
      <div className="hero__labels" aria-hidden="true">
        <span>N° 01–0{works.length}</span>
        <span>Selected paintings</span>
        <span>{works[0].medium}</span>
        <span>
          {site.role} · {site.country}
        </span>
      </div>

      <h1 id="hero-title" className="hero__name">
        <span className="hero__line hero__line--a">
          <span>Eno</span>
        </span>
        <span className="hero__line hero__line--b">
          <em>Bassey</em>
        </span>
        <span className="sr-only">, Nigerian visual artist</span>
      </h1>

      <div className="hero__arch-wrap">
        <a
          href={`#${w.slug}`}
          className="hero__arch"
          data-cursor="View"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-label={`View ${w.title} (${w.year})`}
        >
          {works.map((x, n) => (
            <Image
              key={x.slug}
              src={x.image.src}
              alt={n === i ? x.image.alt : ""}
              fill
              sizes="(max-width: 760px) 80vw, 34vw"
              preload={n === 0}
              className={n === i ? "is-on" : ""}
            />
          ))}
        </a>
        <div className="hero__caption" aria-live="polite">
          <span className="hero__count">
            0{i + 1} / 0{works.length}
          </span>
          <span className="hero__title">
            {w.title}
            {w.year !== "—" && <em>, {w.year}</em>}
          </span>
          <span className="hero__bar" key={i} style={{ animationPlayState: paused ? "paused" : "running" }} />
        </div>

        <div className="hero__float hero__float--a" aria-hidden="true">
          <Image src="/art/identity-face.webp" alt="" fill sizes="160px" />
        </div>
        <div className="hero__float hero__float--b" aria-hidden="true">
          <Image src="/art/reclaimed-red-detail.webp" alt="" fill sizes="160px" />
        </div>
      </div>

      <div className="hero__foot">
        <p className="hero__motto">
          <span>Learn.</span> <span>Unlearn.</span> <em>Relearn.</em>
        </p>
        <p className="hero__lede">
          Paintings of Black figures carrying their heritage with grace: cowries, coral, bronze and the quiet glory of being seen.
        </p>
        <div className="hero__ctas">
          <a href="#works" className="pill pill--light">
            View the works
          </a>
          <a href="#commission" className="pill pill--line">
            Commission a piece
          </a>
        </div>
      </div>

      <a href="#exhibitions" className="ticket" aria-label={`Exhibition: ${show.title}`}>
        <NowBadge start={show.start} end={show.end} />
        <span className="ticket__t">{show.title}</span>
        <span className="ticket__d">Nov 28–30, 2026 · Victoria Island, Lagos</span>
      </a>
    </section>
  );
}

/** Shows "Now showing" while an exhibition is running, "Recently shown" after, "Coming up" before. */
const noop = () => () => {};

export function NowBadge({ start, end }: { start?: string; end?: string }) {
  // Server render has no "today", so it shows a neutral label; the client fills in the real status.
  const today = useSyncExternalStore(noop, () => new Date().toISOString().slice(0, 10), () => "");
  let label = "Exhibition";
  if (today && start && end) label = today < start ? "Coming up" : today > end ? "Recently shown" : "Now showing";
  return <span className={`badge ${label === "Now showing" ? "is-live" : ""}`}>{label}</span>;
}
