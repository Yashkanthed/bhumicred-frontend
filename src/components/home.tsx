import { Hero } from "./sections/hero";
import { Manifesto } from "./sections/manifesto";
import { Marquee } from "./sections/marquee";
import { Challenge } from "./sections/challenge";
import { Platform } from "./sections/platform";
import { Journeys } from "./sections/journeys";
import { Marketplace } from "./sections/marketplace";
import { Intelligence } from "./sections/intelligence";
import { Impact } from "./sections/impact";
import { Roadmap } from "./sections/roadmap";
import { Testimonials } from "./sections/testimonials";
import { Partners } from "./sections/partners";
import { Journal } from "./sections/journal";
import { FAQ } from "./sections/faq";
import { CTA } from "./sections/cta";

export function Home() {
  return (
    <div className="relative">
      <Hero />
      <Marquee />
      <Manifesto />
      <Challenge />
      <Platform />
      <Journeys />
      <Marketplace />
      <Intelligence />
      <Impact />
      <Roadmap />
      <Testimonials />
      <Partners />
      <Journal />
      <FAQ />
      <CTA />
    </div>
  );
}
