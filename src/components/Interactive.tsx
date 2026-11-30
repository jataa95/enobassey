"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useScrollVar } from "./motion";

/** A sentence whose words light up one by one as it scrolls through the viewport. */
export function Statement({ text }: { text: string }) {
  const ref = useScrollVar<HTMLParagraphElement>("--p");
  const words = text.split(" ");
  return (
    <p ref={ref} className="statement">
      {words.map((w, i) => (
        <span key={i} style={{ "--a": i / words.length, "--b": (i + 1) / words.length } as CSSProperties}>
          {i === words.length - 2 || i === words.length - 1 ? <em>{w}</em> : w}{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * A magnifying glass over a high-resolution photo of the painting.
 * Mouse: follows the pointer. Touch: drag a finger. Keyboard: arrow keys move the lens.
 */
export function Loupe({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0.42, y: 0.38 });
  const [active, setActive] = useState(false);
  const ZOOM = 3;

  // A slow idle drift so the lens is discovered even before anyone touches it.
  useEffect(() => {
    if (active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    let raf = 0;
    const loop = () => {
      t += 0.004;
      setPos({ x: 0.45 + Math.cos(t) * 0.2, y: 0.42 + Math.sin(t * 1.3) * 0.18 });
      raf = requestAnimationFrame(loop);
    };
    const el = box.current!;
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) loop();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [active]);

  const place = (cx: number, cy: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos({ x: Math.min(1, Math.max(0, (cx - r.left) / r.width)), y: Math.min(1, Math.max(0, (cy - r.top) / r.height)) });
  };

  return (
    <div
      ref={box}
      className={`loupe ${active ? "is-active" : ""}`}
      style={{ "--x": pos.x, "--y": pos.y, "--z": ZOOM, "--src": `url(${src})` } as CSSProperties}
      onPointerMove={(e) => {
        setActive(true);
        place(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        setActive(true);
        place(e.clientX, e.clientY);
        if (e.pointerType !== "mouse") (e.target as Element).setPointerCapture?.(e.pointerId);
      }}
      tabIndex={0}
      role="img"
      aria-label={`${alt}. Magnifier: use arrow keys to move the lens.`}
      onKeyDown={(e) => {
        const d = 0.04;
        const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
        const v = m[e.key];
        if (!v) return;
        e.preventDefault();
        setActive(true);
        setPos((p) => ({ x: Math.min(1, Math.max(0, p.x + v[0])), y: Math.min(1, Math.max(0, p.y + v[1])) }));
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="loupe__img" draggable={false} />
      <span className="loupe__lens" aria-hidden="true" />
      <span className="loupe__hint" aria-hidden="true">
        {active ? `${ZOOM}× magnification` : "Move across the painting"}
      </span>
    </div>
  );
}
