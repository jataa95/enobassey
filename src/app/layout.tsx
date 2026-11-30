import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import { site, works, faqs } from "@/content/site";
import { Cursor, Preloader, SmoothScroll } from "@/components/motion";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = "Eno Bassey — Visual Artist, Nigeria";
const description =
  "Eno Bassey is a Nigerian visual artist painting Black figures who carry their heritage with grace: cowries, coral, bronze and the quiet glory of being seen. Acrylic on canvas. Commissions and acquisitions open.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Eno Bassey" },
  description,
  keywords: ["Eno Bassey", "Nigerian artist", "African contemporary art", "acrylic painting", "figurative painting", "portrait commission Nigeria", "Lagos art"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1e0d0a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      nationality: "Nigerian",
      email: site.email,
      url: site.url,
      sameAs: site.socials.map((s) => s.href),
    },
    ...works.map((w) => ({
      "@type": "VisualArtwork",
      name: w.title,
      artform: "Painting",
      artMedium: "Acrylic",
      artworkSurface: "Canvas",
      ...(w.year !== "—" && { dateCreated: w.year }),
      creator: { "@type": "Person", name: site.name },
      image: `${site.url}${w.image.src}`,
      url: `${site.url}/#${w.slug}`,
    })),
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("eno-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("preloading")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
