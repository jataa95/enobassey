"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Media } from "@/content/site";
import { Button } from "./Button";

export function Lightbox({ items, index, title, onClose }: { items: Media[]; index: number; title: string; onClose: () => void }) {
  const [i, setI] = useState(index);
  const [zoom, setZoom] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const startX = useRef<number | null>(null);
  const go = (d: number) => {
    setZoom(false);
    setI((n) => (n + d + items.length) % items.length);
  };

  useEffect(() => {
    const html = document.documentElement;
    const prev = document.activeElement as HTMLElement | null;
    html.classList.add("locked");
    barRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      html.classList.remove("locked");
      window.removeEventListener("keydown", key);
      prev?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const m = items[i];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: view ${i + 1} of ${items.length}`}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null || zoom) return;
        const dx = e.clientX - startX.current;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
    >
      <div className="lightbox__bar" ref={barRef}>
        <span>{title}</span>
        <span>
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <Button onClick={onClose} variant="cream" size="sm" icon="none">
          Close
        </Button>
      </div>

      <div
        className={`lightbox__stage ${zoom ? "is-zoom" : ""}`}
        onPointerMove={(e) => {
          if (!zoom) return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--ox", `${((e.clientX - r.left) / r.width) * 100}%`);
          e.currentTarget.style.setProperty("--oy", `${((e.clientY - r.top) / r.height) * 100}%`);
        }}
      >
        {m.kind === "film" ? (
          <video key={m.src} src={m.src} poster={m.poster} autoPlay muted loop playsInline controls aria-label={m.alt} />
        ) : (
          <button className="lightbox__img" onClick={() => setZoom((z) => !z)} data-cursor={zoom ? "Zoom out" : "Zoom in"} aria-label={zoom ? "Zoom out" : "Zoom in"}>
            <Image key={m.src} src={m.src} alt={m.alt} fill sizes="100vw" quality={75} />
          </button>
        )}
      </div>

      <p className="lightbox__cap">{m.alt}</p>

      {items.length > 1 && (
        <>
          <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous view">
            ←
          </button>
          <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next view">
            →
          </button>
        </>
      )}
    </div>
  );
}
