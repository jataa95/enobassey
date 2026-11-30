# Eno Bassey — Visual Artist

Portfolio and commissions site for Nigerian painter **Eno Bassey** ([@_enobassey](https://www.instagram.com/_enobassey/)).

Built with Next.js 16 (App Router, Turbopack), React 19 and Lenis smooth scrolling. It's a single static page with no backend.

## What's on the page

| Section | What it does |
| --- | --- |
| Intro | A one-time "From blank canvas to masterpiece" curtain (once per session, skipped for reduced motion) |
| Hero | Gallery-arch slideshow of the six paintings, parallax detail crops, live exhibition ticket |
| Statement | "Black women create beautiful things." Words light up as you scroll |
| 01 Works | Each painting is a "room". The page background shifts between clay-red and gold shades per work. Hover plays the studio film; click opens a lightbox with every view, zoom and swipe |
| 02 Up Close | A magnifying loupe over *Reclaimed Identity* (mouse, touch drag or arrow keys), plus four macro films |
| 03 Studio | Process in four steps with timelapse films |
| On the easel | A teaser for the work in progress, linking to Instagram |
| 04 Artist | Bio, practice and an exhibitions list. The "Now showing" badge is date-aware |
| 05 FAQ | Native `<details>` accordion |
| 06 Commission | Enquiry form that opens a pre-filled email. Every "Enquire" button pre-selects its painting |

## Colour system

Shades of clay red and gold only. The tokens live at the top of `src/app/globals.css`:

- Clay: `#1e0d0a` `#2e130e` `#4a1b13` `#6b2417` `#8e2a1a` `#a8432a` `#c9694a`
- Gold: `#8a6115` `#c8952c` `#dcb04f` `#e2bf74` `#efdcb3` `#f6ecd6`

Each painting's room colours are set per work in `src/content/site.ts` (`bg`, `fg`, `accent`).

## Editing content

All copy, artwork data, exhibitions, FAQs and links live in **`src/content/site.ts`**. To add a painting:

1. Export the photo as WebP (about 1440px on the long edge) into `public/art/`.
2. Optionally add a muted MP4 loop and a poster into `public/film/`.
3. Add an entry to `works`.

### To confirm with Eno before launch

Items marked `CONFIRM` in `site.ts`:

- Titles, years and sizes for the two untitled figure-in-landscape paintings (coral gown and white shirt with red lace).
- Two paintings are both titled **Reclaimed Identity**: the 10 × 10 in (2026) and the 48 × 60 in (2025). Check that the large one is correct.
- Year and details for the Africa Collective × AfCFTA Secretariat feature.
- FAQ answers (commissions, shipping, timelines) are drafts.
- `site.url` assumes `enobassey.vercel.app`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build && npm start
```

Media came from the artist's Drive folder. Photos are in `public/art`. The films in `public/film` are re-encoded, muted and trimmed. They load only when on screen, and hover-only films are never downloaded on touch devices.

Built by [oj.dzn](https://ojdzn.vercel.app).
