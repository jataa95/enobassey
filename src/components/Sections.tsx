import Image from "next/image";
import { closeups, exhibitions, faqs, keywords, nav, site, steps, works } from "@/content/site";
import { Film, Reveal } from "./motion";
import { NowBadge } from "./Hero";
import { Loupe, Statement } from "./Interactive";

export function Marquee() {
  const row = [...keywords, ...keywords];
  return (
    <div className="marquee" aria-label={`Themes: ${keywords.join(", ")}`}>
      <div className="marquee__track" aria-hidden="true">
        {row.map((k, i) => (
          <span key={i}>
            {i % 2 ? <em>{k}</em> : k}
            <i>✶</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Quote() {
  return (
    <section className="quote" aria-label="A note from the studio">
      <Statement text="Black women create beautiful things." />
      <Reveal as="p" className="quote__by">
        A note from the studio · {site.handle}
      </Reveal>
    </section>
  );
}

export function UpClose() {
  return (
    <section className="closer" id="closer" aria-labelledby="closer-title">
      <div className="closer__head">
        <p className="eyebrow">
          <span>02</span> Up Close
        </p>
        <Reveal as="h2" className="h2">
          <span id="closer-title">
            Every mark is <em>intentional</em>
          </span>
        </Reveal>
        <p className="closer__lede">
          Photographs flatten paint. Move across <em>Reclaimed Identity</em> to see the ridged vermilion ground, the cowries and the stippled violet skin
          the way you would standing in front of it.
        </p>
      </div>
      <div className="closer__grid">
        <Loupe src="/art/reclaimed-red-xl.webp" alt={works[0].image.alt} />
        <ul className="closer__tiles">
          {closeups.map((c, i) => (
            <Reveal as="li" key={c.film} delay={i * 80} className="tile">
              <div className="tile__media">
                <Film src={c.film} poster={c.poster} label={c.title} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section className="studio" id="studio" aria-labelledby="studio-title">
      <div className="studio__intro">
        <div className="studio__sticky">
          <p className="eyebrow">
            <span>03</span> In the Studio
          </p>
          <Reveal as="h2" className="h2">
            <span id="studio-title">
              From blank canvas <em>to masterpiece</em>
            </span>
          </Reveal>
          <p className="studio__lede">Masterpieces arise from chaos: jars of colour, brushes in every cup, and hours at the easel.</p>
          <div className="studio__reel" data-cursor="In progress">
            <Film src="/film/studio.mp4" poster="/film/studio.webp" label="Eno Bassey painting In All Her Glory (II) at the easel" />
            <span className="studio__rec">
              <i /> Painting <em>In All Her Glory (II)</em>
            </span>
          </div>
        </div>
      </div>
      <ol className="steps">
        {steps.map((s) => (
          <Reveal as="li" key={s.n} className="step">
            <div className="step__media">
              {s.media.kind === "film" ? (
                <Film src={s.media.src} poster={s.media.poster!} label={s.media.alt} />
              ) : (
                <Image src={s.media.src} alt={s.media.alt} fill sizes="(max-width: 900px) 92vw, 40vw" />
              )}
            </div>
            <div className="step__text">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function OnTheEasel() {
  return (
    <section className="easel" aria-labelledby="easel-title">
      <div className="easel__phone">
        <Film src="/film/easel.mp4" poster="/film/easel.webp" label="A new painting in progress: a sculpted head on a pedestal before golden drapery" />
      </div>
      <div className="easel__text">
        <p className="eyebrow eyebrow--light">On the easel now</p>
        <Reveal as="h2" className="h2">
          <span id="easel-title">
            Something new is <em>taking shape</em>
          </span>
        </Reveal>
        <p>Golden drapery, a sculpted head, a story not yet told. Follow the work as it comes together.</p>
        <a className="pill pill--light" href={site.instagram} target="_blank" rel="noopener noreferrer">
          Follow on Instagram {site.handle}
        </a>
      </div>
    </section>
  );
}

export function Artist() {
  return (
    <section className="artist" id="artist" aria-labelledby="artist-title">
      <div className="artist__media">
        <div className="artist__portrait">
          <Image src="/art/eno-portrait.webp" alt="Eno Bassey seated in her studio beside Perfect Pair" fill sizes="(max-width: 900px) 92vw, 42vw" />
        </div>
        <p className="caption">Eno Bassey in the studio with Perfect Pair, 2025</p>
        <div className="artist__inset">
          <Image src="/art/eno-painting.webp" alt="Eno at work on Reclaimed Identity" fill sizes="200px" />
        </div>
      </div>
      <div className="artist__text">
        <p className="eyebrow">
          <span>04</span> The Artist
        </p>
        <Reveal as="h2" className="h2">
          <span id="artist-title">
            Painting lineage, womanhood and <em>the glory of being seen</em>
          </span>
        </Reveal>
        <div className="artist__bio">
          <p>
            Eno Bassey is a Nigerian visual artist whose acrylic paintings set Black figures, very often women, at the centre of richly staged worlds:
            tufted sofas and vanity mirrors, fields under moving skies, grounds of saturated vermilion and saffron.
          </p>
          <p>
            Her figures are painted in a signature violet-dark skin, finely stippled so it catches light like velvet. Heritage is held, quite literally.
            Ife bronze heads are cradled to the chest, Benin masks carried like heirlooms, cowries threaded through braids, coral worn at the throat. The
            paintings ask what it means to carry where you come from, and to wear it with grace.
          </p>
        </div>
        <dl className="specs specs--wide">
          <div>
            <dt>Practice</dt>
            <dd>Figurative painting</dd>
          </div>
          <div>
            <dt>Medium</dt>
            <dd>Acrylic on canvas</dd>
          </div>
          <div>
            <dt>Studio</dt>
            <dd>{site.country}</dd>
          </div>
          <div>
            <dt>Motto</dt>
            <dd>{site.motto}</dd>
          </div>
        </dl>

        <div className="shows" id="exhibitions">
          <h3 className="shows__h">Exhibitions & features</h3>
          <ul>
            {exhibitions.map((e) => (
              <li key={e.title}>
                <span className="shows__y">{e.year}</span>
                <div>
                  <p className="shows__t">
                    {e.title} {e.start && <NowBadge start={e.start} end={e.end} />}
                  </p>
                  <p className="shows__d">{e.detail}</p>
                  <p className="shows__w">{e.where}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq__head">
        <p className="eyebrow">
          <span>05</span> Before You Begin
        </p>
        <Reveal as="h2" className="h2">
          <span id="faq-title">
            Questions, <em>answered</em>
          </span>
        </Reveal>
        <p>Anything else? Ask the studio directly.</p>
        <a className="pill pill--ink" href={`mailto:${site.email}`}>
          Ask the studio
        </a>
      </div>
      <div className="faq__list">
        {faqs.map((f, i) => (
          <details key={f.q} className="qa">
            <summary>
              <span className="qa__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="qa__q">{f.q}</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div>
          <p className="footer__h">Explore</p>
          {nav.slice(0, 5).map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
        <div>
          <p className="footer__h">Works</p>
          {works.map((w) => (
            <a key={w.slug} href={`#${w.slug}`}>
              {w.title}
              {w.year !== "—" && <span>, {w.year}</span>}
            </a>
          ))}
        </div>
        <div>
          <p className="footer__h">Studio</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
          <a href="#commission">Start a commission</a>
        </div>
      </div>
      <a href="#top" className="footer__mark" aria-label="Back to top">
        Eno <em>Bassey</em>
      </a>
      <div className="footer__base">
        <p>© 2026 Eno Bassey. All works and images © the artist.</p>
        <p>{site.motto}</p>
        <p>
          Built by{" "}
          <a href={site.credit.href} target="_blank" rel="noopener noreferrer">
            {site.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
