"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { STEPS } from "@/content/site";
import { BioLab } from "../bio/BioLab";

/** Os 6 passos na escola: a linha enche conforme a leitura avança. */
function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <ol ref={list} className="relative mt-8 grid gap-6 lg:grid-cols-6 lg:gap-4">
      <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-1 rounded bg-white/10 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[1.35rem] lg:h-1 lg:w-auto" />
      <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-6 left-[1.35rem] top-6 w-1 origin-top rounded bg-flame lg:hidden" />
      <motion.span aria-hidden style={{ scaleX: fill }} className="absolute left-6 right-6 top-[1.35rem] hidden h-1 origin-left rounded bg-flame lg:block" />
      {STEPS.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 lg:block">
          <motion.span
            initial={{ scale: 0.6, backgroundColor: "#1b4d36", color: "#ffffff" }}
            whileInView={{ scale: 1, backgroundColor: "#ffb224", color: "#0d1f17" }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }}
            transition={{ delay: (i % 6) * 0.08 }}
            className="z-[1] grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-bold"
          >
            {i + 1}
          </motion.span>
          <div className="lg:mt-4">
            <h4 className="font-display font-bold leading-snug">{s.title}</h4>
            <p className="mt-1 text-sm text-white/70">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-16 overflow-hidden bg-forest py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">Agora, olhe por dentro do biodigestor</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/75">Como funciona o biodigestor. Experimente: alimente, olhe por dentro, acenda o fogão e regue a horta.</p>
        <div className="mt-10">
          <BioLab />
        </div>
        <h3 className="mt-20 font-display text-2xl font-bold sm:text-3xl">Na escola, em seis passos</h3>
        <Journey />
      </div>
    </section>
  );
}
