"use client";
import { useState } from "react";
import { BEST_PHOTOS, DONE, GENERAL_LP, PHOTO_CAPTION } from "@/content/site";
import { Section } from "../ui/Section";
import { CountUp } from "../ui/CountUp";
import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { Photo } from "../ui/Photo";
import { Dialog } from "../ui/Dialog";

const BIG = [
  { src: "05", alt: "Biodigestor instalado em uma escola, ao lado de um painel do projeto" },
  { src: "20", alt: "Estudantes reunidos em um encontro do projeto" },
  { src: "09", alt: "Equipe ao lado de um biodigestor recém-instalado" },
];

export function Done() {
  const [open, setOpen] = useState<(typeof BEST_PHOTOS)[number] | null>(null);
  return (
    <div className="[&>section]:overflow-x-clip">
    <Section id="o-que-fizemos" tone="forest" title="O que já fizemos" lead="O projeto já é realidade em escolas do Amazonas.">
      {/* cada número sobre uma foto real, em largura total */}
      <ul className="relative left-1/2 mt-12 w-screen -translate-x-1/2">
        {DONE.map((n, i) => (
          <li key={n.label} className="relative flex h-[85svh] items-end overflow-hidden">
            <Parallax amount={10}><Photo src={BIG[i].src} alt={BIG[i].alt} sizes="100vw" /></Parallax>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <Reveal className="relative mx-auto w-full max-w-6xl px-5 pb-12 sm:px-8">
              <p className="font-display text-[5.5rem] font-extrabold leading-none tracking-tighter text-white sm:text-[11rem]"><CountUp value={n.value} /></p>
              <p className="max-w-xl text-2xl font-bold text-flame sm:text-4xl">{n.label}</p>
              <p className="mt-3 text-xs text-white/70">{PHOTO_CAPTION}{i === 1 && ". Participações não são necessariamente pessoas únicas."}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <figure className="mx-auto mt-10 max-w-3xl">
        <video src="/media/video/espaco.mp4" poster="/media/video/espaco.jpg" controls muted loop playsInline preload="none" className="aspect-video w-full rounded-3xl bg-black" aria-label="Ilustração do espaço do biodigestor" />
        <figcaption className="mt-2 text-xs text-white/60">Ilustração do espaço do biodigestor. Não é um registro real.</figcaption>
      </figure>

      <div className="-mx-5 mt-10 overflow-hidden sm:-mx-8">
        <ul className="marquee flex w-max">
          {[...BEST_PHOTOS, ...BEST_PHOTOS].map((p, i) => (
            <li key={i} aria-hidden={i >= BEST_PHOTOS.length || undefined} className="mr-4 shrink-0">
              <button type="button" tabIndex={i >= BEST_PHOTOS.length ? -1 : 0} onClick={() => setOpen(p)} aria-label={`Ampliar: ${p.alt}`} className="relative block h-48 w-72 overflow-hidden rounded-2xl">
                <Photo src={p.src} alt={p.alt} sizes="290px" eager className="transition duration-500 hover:scale-110" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs text-white/60">{PHOTO_CAPTION}. Toque em uma foto para ampliar.</p>
      <a href={GENERAL_LP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full border-2 border-white/60 px-6 py-3 font-bold hover:bg-white hover:text-forest">Ver a página geral do Escolas do Futuro</a>

      {open && (
        <Dialog label={open.alt} onClose={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/media/fotos/${open.src}.webp`} alt={open.alt} className="max-h-[78svh] w-full bg-black object-contain" />
          <p className="p-4 text-sm text-muted">{PHOTO_CAPTION}</p>
        </Dialog>
      )}
    </Section>
    </div>
  );
}
