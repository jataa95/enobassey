import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Works } from "@/components/Works";
import { Commission } from "@/components/Commission";
import { Marquee, Quote, UpClose, Studio, OnTheEasel, Artist, Faq, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#works" className="skip">
        Skip to the works
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Quote />
        <Works />
        <UpClose />
        <Studio />
        <OnTheEasel />
        <Artist />
        <Faq />
        <Commission />
      </main>
      <Footer />
    </>
  );
}
