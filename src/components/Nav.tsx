"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, site, works } from "@/content/site";
import { Button } from "./Button";

const previews = [works[0], works[2], works[1], works[3], works[4], works[5]];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("locked", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <a href="#top" className="nav__mark" onClick={() => setOpen(false)} aria-label="Eno Bassey, back to top">
          Eno <em>Bassey</em>
        </a>
        <p className="nav__meta">
          {site.role} · {site.country}
        </p>
        <div className="nav__right">
          <Button href="#commission" size="sm" icon="none" className="nav__cta">
            Commission
          </Button>
          <button className="nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="nav__menu-label">{open ? "Close" : "Menu"}</span>
            <span className="nav__burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Primary">
          <ol className="menu__list">
            {nav.map((n, i) => (
              <li key={n.href} style={{ "--i": i } as React.CSSProperties}>
                <a href={n.href} onClick={() => setOpen(false)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                  <span className="menu__n">0{i + 1}</span>
                  <span className="menu__t">{n.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__preview" aria-hidden="true">
          {previews.map((w, i) => (
            <Image key={w.slug} src={w.image.src} alt="" fill sizes="30vw" className={i === hover ? "is-on" : ""} />
          ))}
        </div>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
          <span>{site.motto}</span>
        </div>
      </div>
    </>
  );
}
