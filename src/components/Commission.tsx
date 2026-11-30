"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site, works } from "@/content/site";
import { workLabel } from "./Works";
import { Button } from "./Button";

const general = ["A commissioned portrait", "A couple or family portrait", "A portrait with a pet"];
const sizes = ["Not sure yet", "Small (up to 24 in)", "Medium (around 36 × 48 in)", "Large (48 × 60 in or more)"];

export function Commission() {
  const options = [...general, ...works.map(workLabel), "Something else"];
  const [interest, setInterest] = useState(options[0]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    window.addEventListener("enquire", on);
    return () => window.removeEventListener("enquire", on);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Reply to: ${d.get("reply")}`,
      `Interested in: ${interest}`,
      `Size: ${d.get("size")}`,
      `Shipping to: ${d.get("ship") || "-"}`,
      "",
      `${d.get("story") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${interest} (${d.get("name")})`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section className="commission" id="commission" aria-labelledby="commission-title">
      <div className="commission__intro">
        <p className="eyebrow eyebrow--light">
          <span>06</span> Commissions & Acquisitions
        </p>
        <h2 id="commission-title" className="h2">
          Let&apos;s paint <em>your story</em>
        </h2>
        <p>
          Tell Eno who should be in the frame, what they carry and where the painting will live. You&apos;ll hear back with ideas, sizes and a quote.
        </p>
        <ul className="commission__direct">
          <li>
            <span>Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span>Instagram</span>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              DM {site.handle}
            </a>
          </li>
        </ul>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <label>
          <span>Your name</span>
          <input name="name" required autoComplete="name" placeholder="Adaeze Okon" />
        </label>
        <label>
          <span>Email or phone</span>
          <input name="reply" required autoComplete="email" placeholder="you@example.com" />
        </label>
        <label className="form__full">
          <span>I&apos;m interested in</span>
          <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Size</span>
          <select name="size" defaultValue={sizes[0]}>
            {sizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Shipping to</span>
          <input name="ship" autoComplete="country-name" placeholder="City, country" />
        </label>
        <label className="form__full">
          <span>Tell the story</span>
          <textarea name="story" rows={4} placeholder="Who is it for? What should they wear, hold or carry? Any photos you'd like to share?" />
        </label>
        <Button type="submit" icon="up" className="form__send">
          {sent ? "Opening your email app…" : "Send enquiry"}
        </Button>
        <p className="form__note">This opens your email app with everything filled in. Prefer Instagram? DM {site.handle}.</p>
      </form>
    </section>
  );
}
