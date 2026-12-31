import { NAV_M1 } from "@/content/site";
import type { Content } from "@/lib/content";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Hero } from "./Hero";
import { Kit } from "./Kit";
import { Done } from "./Done";
import { HowItWorks } from "./HowItWorks";
import { Dates } from "./Dates";
import { Workshops } from "./Workshops";
import { Join } from "./Join";

export function MomentOne({ content }: { content: Content }) {
  return (
    <>
      <Header nav={NAV_M1} />
      <main id="conteudo">
        <Hero />
        <Kit />
        <Done />
        <HowItWorks />
        <Dates dates={content.dates} />
        <Workshops />
        <Join volunteerName={content.volunteerName} />
      </main>
      <Footer />
    </>
  );
}
