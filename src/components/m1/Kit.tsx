"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { KIT, type KitPiece } from "@/content/site";
import { Section } from "../ui/Section";
import { Tilt } from "../ui/Tilt";
import { Dialog } from "../ui/Dialog";
import { KitDrawing } from "./KitDrawing";

const SIM = "Simulação, sujeita à aprovação da Siemens";

function Art({ piece }: { piece: KitPiece }) {
  if (piece.image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={piece.image} alt={`${piece.title} com a marca Siemens (${SIM})`} className="h-full w-full object-contain" />;
  return <KitDrawing art={piece.id} />;
}
const STAGE = "bg-[radial-gradient(120%_90%_at_50%_0%,#2f7a5a_0%,#123828_55%,#081b12_100%)]";

export function Kit() {
  const [open, setOpen] = useState<KitPiece | null>(null);
  return (
    <Section id="enxoval" tone="white" title="O enxoval da edição" lead="Veja como a Siemens estará presente nas escolas.">
      <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-6 md:overflow-visible md:px-0">
        {KIT.map((p, i) => (
          <motion.li key={p.id} className={`w-[78%] shrink-0 snap-center md:w-auto ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
            initial={{ opacity: 0, rotate: i % 2 ? 4 : -4, y: 60 }} whileInView={{ opacity: 1, rotate: 0, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: (i % 3) * 0.1, type: "spring", stiffness: 110, damping: 15 }}>
            <Tilt>
              <button type="button" onClick={() => setOpen(p)} aria-label={`Ampliar: ${p.title}`} className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-mint text-left">
                <span className={`block h-52 w-full p-3 md:h-64 ${STAGE}`}><Art piece={p} /></span>
                <span className="mt-4 px-5 font-display text-xl font-bold text-forest">{p.title}</span>
                <span className="mt-1 px-5 text-sm text-muted">{p.text}</span>
                <span className="mt-3 px-5 pb-5 text-xs font-semibold text-river">{SIM}</span>
              </button>
            </Tilt>
          </motion.li>
        ))}
      </ul>
      {open && (
        <Dialog label={open.title} onClose={() => setOpen(null)}>
          <div className="p-6 sm:p-10">
            <div className={`h-[52svh] rounded-2xl p-4 ${STAGE}`}><Art piece={open} /></div>
            <h3 className="mt-5 text-2xl font-bold text-forest">{open.title}</h3>
            <p className="mt-1 text-muted">{open.text}</p>
            <p className="mt-2 text-sm font-semibold text-river">{SIM}</p>
          </div>
        </Dialog>
      )}
    </Section>
  );
}
