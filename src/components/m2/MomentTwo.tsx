import { NAV_M2 } from "@/content/site";
import type { Content } from "@/lib/content";
import type { Reading } from "@/lib/tracker";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Kit } from "../m1/Kit";
import { Dates } from "../m1/Dates";
import { Dashboard } from "./Dashboard";

export function MomentTwo({ content, readings }: { content: Content; readings: Reading[] }) {
  return (
    <>
      <Header nav={NAV_M2} />
      <main id="conteudo" className="[&>section:first-child]:bg-forest">
        <div className="h-16 bg-forest" />
        <Dashboard content={content} readings={readings} />
        <div id="como-tudo-comecou" className="border-t-8 border-flame">
          <p className="bg-white px-5 pt-12 text-center font-display text-3xl font-bold text-forest">Como tudo começou</p>
          <Kit />
          <Dates dates={content.dates} />
        </div>
      </main>
      <Footer />
    </>
  );
}
