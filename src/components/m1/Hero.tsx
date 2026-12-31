"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { DONE } from "@/content/site";
import { useSoftReducedMotion } from "@/lib/motion";
import { SiemensLogo } from "../SiemensLogo";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const reduce = useSoftReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => { if (reduce) video.current?.pause(); }, [reduce]);
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  // o que já existe, dito na primeira tela
  const facts = [
    { value: 6, label: "escolas previstas para 2027" },
    { value: DONE[0].value, label: DONE[0].label },
    { value: DONE[1].value, label: DONE[1].label },
  ];

  return (
    <section ref={ref} id="boas-vindas" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest text-white">
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-10">
        <video ref={video} className="h-full w-full object-cover" poster="/media/video/abertura.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src="/media/video/abertura-m.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/media/video/abertura.mp4" type="video/mp4" />
        </video>
        {/* escurece só onde há texto, para o vídeo aparecer */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,20,12,0.92)_0%,rgba(4,20,12,0.45)_45%,rgba(4,20,12,0.05)_70%,rgba(4,20,12,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(4,20,12,0.6),transparent_65%)]" />
      </motion.div>

      <motion.div style={reduce ? undefined : { opacity: fade }} className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <div className="enter-up flex items-center gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-branca.webp" alt="Escolas do Futuro" className="h-14 w-auto sm:h-16" />
          <span aria-hidden className="h-10 w-px bg-white/40" />
          <SiemensLogo className="h-5 brightness-0 invert sm:h-7" />
        </div>

        <h1 className="mt-6 text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.035em] sm:text-7xl lg:text-[6rem]">
          {["Escolas do Futuro", "- Siemens"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <span className="enter-line block" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="enter-up mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" style={{ animationDelay: ".55s" }}>
          <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Em 2027, a Siemens e o Escolas do Futuro podem levar o biodigestor e a educação ambiental a 6 escolas do Amazonas.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#enxoval" className="rounded-full bg-flame px-7 py-4 font-bold text-forest shadow-[0_10px_40px_-8px_rgba(255,178,36,0.7)] transition hover:-translate-y-0.5 hover:bg-flame-2">Conheça o projeto</a>
            <a href="#participe" className="rounded-full border border-white/50 bg-white/10 px-7 py-4 font-bold backdrop-blur-md transition hover:bg-white hover:text-forest">Quero participar</a>
          </div>
        </div>
      </motion.div>

      <div className="enter-up mt-8 border-t border-white/20 bg-black/25 backdrop-blur-md sm:mt-10" style={{ animationDelay: ".9s" }}>
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-4 sm:px-8 sm:py-5">
          <dl className="grid flex-1 grid-cols-3 gap-3 sm:gap-8">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <dd className="order-1 font-display text-3xl font-extrabold leading-none text-flame sm:text-5xl">{f.value.toLocaleString("pt-BR")}</dd>
                <dt className="order-2 text-[11px] leading-tight text-white/85 sm:max-w-[11rem] sm:text-sm">{f.label}</dt>
              </div>
            ))}
          </dl>
          <button type="button" onClick={toggle} aria-label={playing ? "Pausar vídeo" : "Tocar vídeo"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-forest">
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">{playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 3l9 5-9 5z" />}</svg>
          </button>
        </div>
      </div>
    </section>
  );
}
