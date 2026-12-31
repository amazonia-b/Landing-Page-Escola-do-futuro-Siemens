"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { M2_GOAL, type School } from "@/content/site";
import type { Content } from "@/lib/content";
import type { Reading } from "@/lib/tracker";
import { Section } from "../ui/Section";
import { CountUp } from "../ui/CountUp";
import { Reveal } from "../ui/Reveal";
import { Photo } from "../ui/Photo";

const br = (iso: string) => iso.split("-").reverse().join("/");
const monthName = (m: string) => `${m.slice(5)}/${m.slice(2, 4)}`;
const SOON = <span className="text-2xl text-muted">Em breve</span>;
const sum = (list: (number | null)[]) => (list.some((v) => v !== null) ? list.reduce<number>((a, v) => a + (v ?? 0), 0) : null);

const SERIES = [
  { key: "kg", label: "Resíduo tratado", unit: "kg" },
  { key: "bio", label: "Biofertilizante", unit: "L" },
  { key: "gas", label: "Biogás produzido", unit: "m³" },
  { key: "co2", label: "CO₂ evitado", unit: "kg" },
] as const;

export function Dashboard({ content, readings }: { content: Content; readings: Reading[] }) {
  const { schools: SCHOOLS, moments: MOMENTS, updatedAt: UPDATED_AT, volunteerName: VOLUNTEER_NAME } = content;
  const [school, setSchool] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const schools = useMemo(() => SCHOOLS.filter((s) => !school || s.id === school), [SCHOOLS, school]);
  const inRange = (d: string | null) => !!d && (!from || d.slice(0, 7) >= from) && (!to || d.slice(0, 7) <= to);
  const data = readings.filter((r) => (!school || r.schoolId === school) && inRange(r.date));
  const months = [...new Set(data.map((r) => r.month))].sort();
  const last = data.map((r) => r.date).sort().at(-1);
  const updated = UPDATED_AT ? `Atualizado em ${br(UPDATED_AT)}` : "Aguardando o primeiro registro";
  const progress = (label: string, key: "installedAt" | "launchedAt") => ({ label, n: schools.some((s) => s[key]) ? schools.filter((s) => inRange(s[key])).length : null });
  const moments = MOMENTS.filter((m) => !school || m.schoolId === school);
  const field = "rounded-full border border-forest/20 bg-white px-4 py-2.5 text-sm";

  return (
    <>
      <Section id="resultados" title="Resultados gerais" lead="O que a Siemens e as escolas já construíram juntas.">
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <label className="text-sm font-semibold text-forest">Escola <select value={school} onChange={(e) => setSchool(e.target.value)} className={field}><option value="">Todas</option>{SCHOOLS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label className="text-sm font-semibold text-forest">De <input type="month" value={from} onChange={(e) => setFrom(e.target.value)} className={field} /></label>
          <label className="text-sm font-semibold text-forest">Até <input type="month" value={to} onChange={(e) => setTo(e.target.value)} className={field} /></label>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[progress("Escolas com biodigestor instalado", "installedAt"), progress("Lançamentos realizados", "launchedAt")].map((p) => (
            <div key={p.label} className="rounded-3xl bg-white p-6">
              <h3 className="font-bold text-forest">{p.label}</h3>
              <p className="mt-2 font-display text-4xl font-extrabold text-forest">{p.n === null ? SOON : <>{p.n} de {M2_GOAL}</>}</p>
              <div className="mt-3 flex gap-1.5" aria-hidden>{Array.from({ length: M2_GOAL }, (_, i) => <motion.span key={i} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} transition={{ delay: i * 0.1 }} className={`h-3 flex-1 rounded-full ${p.n !== null && i < p.n ? "bg-leaf" : "bg-mint-2"}`} />)}</div>
              <p className="mt-3 text-xs text-muted">{updated}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Participações em oficinas", v: sum(schools.map((s) => s.workshops)) },
            { label: "Pessoas capacitadas", v: sum(schools.map((s) => s.trained)) },
            { label: `Voluntários da Siemens${VOLUNTEER_NAME ? `: ${VOLUNTEER_NAME}` : ""}`, v: sum(schools.map((s) => s.volunteers)) },
          ].map((c) => (
            <div key={c.label} className="rounded-3xl bg-white p-6">
              <h3 className="font-bold text-forest">{c.label}</h3>
              <p className="mt-2 font-display text-4xl font-extrabold text-forest">{c.v === null ? SOON : <CountUp value={c.v} />}</p>
              <p className="mt-3 text-xs text-muted">{updated}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {SERIES.map((s) => {
            const byMonth = months.map((m) => data.filter((r) => r.month === m).reduce((a, r) => a + r[s.key], 0));
            const max = Math.max(...byMonth, 1);
            return (
              <Reveal key={s.key} className="rounded-3xl bg-white p-6">
                <h3 className="font-bold text-forest">{s.label} ({s.unit})</h3>
                <p className="mt-2 font-display text-4xl font-extrabold text-forest">{data.length ? <CountUp value={byMonth.reduce((a, v) => a + v, 0)} decimals={1} /> : SOON}</p>
                {!!months.length && (
                  <ul className="mt-4 flex h-32 items-end gap-2" aria-label={`${s.label} por mês`}>
                    {months.map((m, i) => (
                      <li key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-[11px] text-muted">
                        <span>{byMonth[i].toLocaleString("pt-BR", { maximumFractionDigits: 1 })}</span>
                        <motion.span initial={{ height: 0 }} whileInView={{ height: `${(byMonth[i] / max) * 68}%` }} transition={{ delay: i * 0.08, duration: 0.7 }} style={{ "--bar": `${(byMonth[i] / max) * 68}%` } as never} className="report-bar w-full max-w-12 rounded-t-lg bg-leaf" />
                        <span>{monthName(m)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 text-xs text-muted">{last ? `Último registro aprovado em ${br(last)}` : "Aguardando o primeiro registro aprovado"}</p>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section id="escolas" tone="white" title="Escolas">
        {!SCHOOLS.length && <p className="mt-6 text-lg text-muted">Em breve: as fichas das {M2_GOAL} escolas entram depois da definição dos nomes.</p>}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCHOOLS.map((s) => (
            <Reveal as="li" key={s.id} className="overflow-hidden rounded-3xl bg-mint">
              <div className="relative h-44 bg-mint-2">{s.photo && <Photo src={s.photo} alt={s.name} />}</div>
              <div className="p-5"><h3 className="text-lg font-bold text-forest">{s.name}</h3><p className="text-sm text-muted">{s.city}</p>
                <p className="mt-3 inline-block rounded-full bg-forest px-3 py-1 text-xs font-bold text-white">{s.stage}</p>
                <p className="mt-3 text-sm text-muted">{readings.some((r) => r.schoolId === s.id) ? `${readings.filter((r) => r.schoolId === s.id).reduce((a, r) => a + r.kg, 0).toLocaleString("pt-BR")} kg de resíduo tratado` : "Números em breve"}</p></div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Timeline schools={SCHOOLS} />

      <Section id="momentos" tone="white" title="Melhores momentos">
        {!moments.length && <p className="mt-6 text-lg text-muted">Em breve: fotos, vídeos e depoimentos aprovados das escolas da edição.</p>}
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {moments.map((m) => (
            <li key={m.src}>
              {m.video ? <video src={m.video} controls preload="none" className="aspect-square w-full rounded-2xl object-cover" /> : <div className="relative aspect-square overflow-hidden rounded-2xl"><Photo src={m.src} alt={m.alt} /></div>}
              {m.quote && <p className="mt-2 text-sm text-muted">“{m.quote}”</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="voluntariado" tone="mint" title={VOLUNTEER_NAME ?? "Voluntariado"}>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[["Voluntários", sum(SCHOOLS.map((s) => s.volunteers))], ["Escolas visitadas", sum(SCHOOLS.map((s) => (s.volunteers ? 1 : null)))]].map(([l, v]) => (
            <div key={l as string} className="rounded-3xl bg-white p-6"><p className="font-display text-4xl font-extrabold text-forest">{v === null ? SOON : <CountUp value={v as number} />}</p><p className="mt-2 text-muted">{l}</p></div>
          ))}
        </div>
      </Section>

      <Section id="relatorio" tone="forest" title="Relatório" lead="Gere um PDF com os números e as fotos desta página. Os filtros de escola e período valem para o relatório.">
        <button type="button" onClick={() => window.print()} className="no-print mt-8 rounded-full bg-flame px-7 py-4 font-bold text-forest hover:bg-flame-2">Baixar relatório</button>
      </Section>
    </>
  );
}

function Timeline({ schools }: { schools: School[] }) {
  const events = schools.flatMap((s) => [
    { date: s.installedAt, label: `Instalação: ${s.name}`, photo: s.photo },
    { date: s.launchedAt, label: `Lançamento: ${s.name}`, photo: s.photo },
    { date: s.flameAt, label: `Teste de chama: ${s.name}`, photo: s.photo },
  ]).filter((e): e is { date: string; label: string; photo: string | null } => !!e.date).sort((a, b) => a.date.localeCompare(b.date));
  const today = new Date().toISOString().slice(0, 10);
  return (
    <Section id="linha-do-tempo" title="Linha do tempo">
      {!events.length && <p className="mt-6 text-lg text-muted">Em breve: instalações, lançamentos e testes de chama em ordem de data.</p>}
      <ol className="mt-8 border-l-4 border-mint-2 pl-6">
        {events.map((e) => (
          <Reveal as="li" key={e.label} x={-20} y={0} className="relative pb-8">
            <span aria-hidden className={`absolute -left-[34px] top-1 h-4 w-4 rounded-full ${e.date <= today ? "bg-forest" : "bg-white ring-4 ring-mint-2"}`} />
            <p className="font-bold text-forest">{br(e.date)}</p><p className="text-muted">{e.label}</p>
            {e.date <= today && e.photo && <div className="relative mt-3 h-40 max-w-sm overflow-hidden rounded-2xl"><Photo src={e.photo} alt={e.label} /></div>}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
