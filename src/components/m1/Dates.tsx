"use client";
import { motion } from "framer-motion";
import type { DateRow } from "@/lib/content";
import { Section } from "../ui/Section";

const day = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
const at = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const NAMES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export function Dates({ dates }: { dates: DateRow[] }) {
  // A escala acompanha as datas cadastradas: do mês da primeira instalação ao do último lançamento.
  const all = dates.flatMap((d) => [...d.install, d.launch]).sort();
  const first = new Date(at(all[0])), last = new Date(at(all[all.length - 1]));
  const START = Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1), END = Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 1, 0);
  const pos = (iso: string) => ((at(iso) - START) / (END - START)) * 100;
  const count = (last.getUTCFullYear() - first.getUTCFullYear()) * 12 + last.getUTCMonth() - first.getUTCMonth() + 1;
  const MONTHS = Array.from({ length: count }, (_, i) => NAMES[(first.getUTCMonth() + i) % 12]);
  return (
    <Section id="datas" tone="white" title="Datas propostas" lead={`Sugestão de calendário para ${first.getUTCFullYear()}.`}>
      <p className="mt-5 inline-block rounded-full bg-flame px-4 py-2 text-sm font-bold text-forest">Datas sugeridas, em validação</p>
      <div className="mt-8" role="table" aria-label="Datas propostas de instalação e lançamento">
        <div role="row" className="grid grid-cols-[5.5rem_1fr] gap-3 text-xs font-semibold text-muted sm:grid-cols-[6.5rem_1fr_13rem]">
          <span role="columnheader">Escola</span>
          <span aria-hidden className="grid auto-cols-fr grid-flow-col">{MONTHS.map((m) => <span key={m} className="border-l border-forest/15 pl-1">{m}</span>)}</span>
          <span role="columnheader" className="hidden sm:block">Instalação e lançamento</span>
        </div>
        {dates.map((d, i) => (
          <div role="row" key={d.school} className="grid grid-cols-[5.5rem_1fr] items-center gap-x-3 border-t border-forest/10 py-3 sm:grid-cols-[6.5rem_1fr_13rem]">
            <span role="rowheader" className="text-sm font-bold text-forest">{d.school}</span>
            <span aria-hidden className="relative block h-7">
              <motion.span className="absolute top-3 h-1 origin-left rounded bg-leaf" style={{ left: `${pos(d.install[1])}%`, width: `${pos(d.launch) - pos(d.install[1])}%` }}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.12, duration: 0.8 }} />
              {[{ p: pos(d.install[0]), c: "bg-forest", delay: 0.1 }, { p: pos(d.launch), c: "bg-flame", delay: 1.1 }].map((m) => (
                <motion.span key={m.c} className={`absolute top-1.5 -ml-2 h-4 w-4 rounded-full ${m.c}`} style={{ left: `${m.p}%` }}
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: m.delay + i * 0.12, type: "spring" }} />
              ))}
            </span>
            <span role="cell" className="col-start-2 text-sm text-muted sm:col-start-3">
              <strong className="text-forest">{d.install[0].slice(8, 10)} e {day(d.install[1])}</strong> · lança <strong className="text-forest">{day(d.launch)}</strong>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 flex flex-wrap gap-5 text-sm text-muted">
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-forest" />Instalação</span>
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-flame" />Lançamento</span>
      </p>
    </Section>
  );
}
