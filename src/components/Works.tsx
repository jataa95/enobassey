"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { works, type Media, type Work } from "@/content/site";
import { Film, Reveal } from "./motion";
import { Lightbox } from "./Lightbox";
import { Button } from "./Button";

/** Fires an event the commission form listens to, then scrolls to it. */
export function enquire(subject: string) {
  window.dispatchEvent(new CustomEvent("enquire", { detail: subject }));
  document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
}

export function workLabel(w: Work) {
  return w.year === "—" ? w.title : `${w.title} (${w.year})`;
}

export function Works() {
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<{ items: Media[]; index: number; title: string } | null>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);

  // The section takes on the colours of whichever painting sits in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const a = works[active];
  const open = (w: Work, index: number) => {
    const items: Media[] = [w.image, ...(w.film ? [{ src: w.film.src, poster: w.film.poster, alt: `${w.title}, filmed in the studio`, kind: "film" as const }] : []), ...w.details];
    setBox({ items, index, title: workLabel(w) });
  };

  return (
    <section
      className="works"
      id="works"
      aria-labelledby="works-title"
      style={{ "--bg": a.bg, "--fg": a.fg, "--accent": a.accent } as CSSProperties}
    >
      <header className="works__head">
        <p className="eyebrow">
          <span>01</span> Selected Works <span className="works__count">({String(works.length).padStart(2, "0")})</span>
        </p>
        <Reveal as="h2" className="h2" >
          <span id="works-title">
            Portraits that carry <em>where we come from</em>
          </span>
        </Reveal>
        <p className="works__intro">
          Each painting is a room you can stand in. Scroll slowly; the walls change colour with every canvas.
        </p>
      </header>

      <ol className="works__list">
        {works.map((w, i) => (
          <li
            key={w.slug}
            id={w.slug}
            className={`work ${i === active ? "is-active" : ""} ${i % 2 ? "work--flip" : ""}`}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <div className="work__media">
              <button className="work__frame" style={w.ratio ? ({ "--ratio": w.ratio } as CSSProperties) : undefined} onClick={() => open(w, 0)} data-cursor="Look closer" aria-label={`Open ${w.title} full screen`}>
                <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 900px) 92vw, 52vw" />
                {w.film && (
                  <span className="work__film">
                    <Film hoverOnly src={w.film.src} poster={w.film.poster} label={`${w.title}, filmed close up in the studio`} />
                  </span>
                )}
                <span className="work__frame-tag">{w.film ? "Still · Hover for film" : "Still"}</span>
              </button>
              {w.details.length > 0 && (
                <ul className="work__thumbs" aria-label={`More views of ${w.title}`}>
                  {w.details.map((d, n) => (
                    <li key={d.src}>
                      <button onClick={() => open(w, n + 1 + (w.film ? 1 : 0))} data-cursor="Open" aria-label={d.alt}>
                        <Image src={d.src} alt="" fill sizes="120px" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="work__info">
              <p className="work__num">
                <span>N° {String(i + 1).padStart(2, "0")}</span>
                <span className="work__tag">{w.tag}</span>
              </p>
              <h3 className="work__title">{w.title}</h3>
              <p className="work__note">{w.note}</p>
              <p className="work__story">{w.story}</p>
              <dl className="specs">
                <div>
                  <dt>Medium</dt>
                  <dd>{w.medium}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{w.size}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{w.year}</dd>
                </div>
              </dl>
              <div className="work__ctas">
                <Button variant="fg" onClick={() => enquire(workLabel(w))}>
                  Enquire about this work
                </Button>
                <Button variant="line" icon="none" onClick={() => open(w, 0)}>
                  {`See all ${1 + w.details.length + (w.film ? 1 : 0)} views`}
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {box && <Lightbox {...box} onClose={() => setBox(null)} />}
    </section>
  );
}
