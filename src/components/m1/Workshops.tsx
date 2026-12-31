"use client";
import { EDUCATOR_QUOTE, WORKSHOPS } from "@/content/site";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { Photo } from "../ui/Photo";
import { FoodPath } from "./FoodPath";

/** Foto real de 2026 onde já temos uma da oficina. */
const PHOTOS: Partial<Record<(typeof WORKSHOPS)[number]["id"], string>> = { compostagem: "06", ods: "24" };

export function Workshops() {
  return (
    <div className="[&>section]:overflow-visible [&>section]:overflow-x-clip">
    <Section id="oficinas" tone="mint" title="Oficinas e a trilha do alimento" lead="Evitar o desperdício primeiro. O biodigestor recebe só o resíduo inevitável.">
      <ul className="mt-12 border-t border-forest/15">
        {WORKSHOPS.map((w) => (
          <Reveal as="li" key={w.id} className="group grid items-center gap-4 border-b border-forest/15 py-8 md:grid-cols-[1.4fr_1fr_14rem] md:gap-8">
            <h3 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-forest transition group-hover:translate-x-2 sm:text-5xl">{w.title}</h3>
            <p className="text-lg text-muted">{w.text}</p>
            {PHOTOS[w.id] && (
              <span className="relative block h-40 overflow-hidden rounded-2xl">
                <Photo src={PHOTOS[w.id]!} alt={`Registro de 2026: ${w.title}`} sizes="240px" className="transition duration-700 group-hover:scale-110" />
              </span>
            )}
          </Reveal>
        ))}
      </ul>
      <div className="relative left-1/2 mt-16 w-screen -translate-x-1/2">
        <FoodPath />
      </div>
      <Reveal className="mt-10">
        <figure className="max-w-3xl rounded-3xl rounded-bl-none bg-white p-6 shadow-soft sm:p-8">
          <blockquote className="text-lg leading-relaxed text-forest sm:text-xl">“{EDUCATOR_QUOTE}”</blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-river">Fala do educador, em aprovação pela Siemens</figcaption>
        </figure>
      </Reveal>
    </Section>
    </div>
  );
}
