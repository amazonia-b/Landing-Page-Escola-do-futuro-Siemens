"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PARTICIPATION } from "@/lib/lead-schema";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";

const inp = "mt-1.5 w-full rounded-2xl border border-forest/20 bg-white px-4 py-3.5 text-base font-normal text-ink outline-none focus:border-forest-3 focus:ring-4 focus:ring-leaf/30 aria-[invalid=true]:border-red-600";
const label = "block text-sm font-semibold text-forest";

export function Join({ volunteerName }: { volunteerName: string | null }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<{ msg: string; field: string }>({ msg: "", field: "" });
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const bad = (f: string) => error.field === f || undefined;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("sending"); setError({ msg: "", field: "" });
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(fd), consent: fd.get("consent") === "on", t: started.current }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setState("error"); setError({ msg: j.error ?? "Não foi possível enviar agora.", field: j.field ?? "" }); return; }
      setState("ok"); form.reset();
    } catch { setState("error"); setError({ msg: "Sem conexão. Verifique a internet e tente de novo.", field: "" }); }
  }

  return (
    <Section id="participe" tone="forest" title={volunteerName ?? "Você gostaria de participar?"} lead="Dê um nome ao voluntariado da Siemens nas escolas.">
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-4">
          {[["Voluntariado", "Colaboradores apoiam as oficinas no dia do lançamento."], ["Palestra da direção", "Uma liderança da Siemens conversa com os estudantes."]].map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.15} x={-30} y={0} className="rounded-3xl bg-white/10 p-6">
              <h3 className="text-xl font-bold text-flame">{t}</h3><p className="mt-1 text-white/85">{d}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <form onSubmit={submit} className="rounded-3xl bg-white p-6 text-ink sm:p-8">
            <label className={label}>Nome que a Siemens quer dar ao voluntariado<input name="volunteerName" required minLength={2} maxLength={80} className={inp} aria-invalid={bad("volunteerName")} /></label>
            <fieldset className="mt-4">
              <legend className={label}>Forma de participação</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {PARTICIPATION.map((p) => (
                  <label key={p} className="cursor-pointer">
                    <input type="radio" name="participation" value={p} required className="peer sr-only" />
                    <span className="inline-block rounded-full border-2 border-forest/20 px-4 py-2.5 text-sm font-semibold text-forest transition peer-checked:scale-105 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-flame">{p}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className={label}>Número aproximado de participantes<input name="people" type="number" inputMode="numeric" required min={1} max={10000} className={inp} aria-invalid={bad("people")} /></label>
              <label className={label}>Escola ou data de interesse<input name="interest" maxLength={120} placeholder="Ex.: Escola 02, em agosto" className={inp} /></label>
              <label className={label}>Seu nome<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={inp} aria-invalid={bad("name")} /></label>
              <label className={label}>Seu e-mail<input name="email" type="email" required maxLength={254} autoComplete="email" className={inp} aria-invalid={bad("email")} /></label>
            </div>
            <div aria-hidden className="absolute -left-[9999px]"><label>Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="mt-5 flex items-start gap-3 text-sm text-muted"><input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>Concordo com o uso dos meus dados para organizar a participação, conforme a <Link href="/privacidade" className="font-semibold text-forest underline">Política de Privacidade</Link>.</span></label>
            <button type="submit" disabled={state === "sending"} className="mt-6 w-full rounded-full bg-flame px-7 py-4 font-bold text-forest transition hover:bg-flame-2 disabled:opacity-60">{state === "sending" ? "Enviando…" : "Quero participar"}</button>
            <div role="status" aria-live="polite" className="mt-3 text-sm font-semibold">
              {state === "ok" && <motion.p initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-2xl bg-mint px-4 py-3 text-forest">Recebemos sua participação. A equipe vai entrar em contato.</motion.p>}
              {state === "error" && <p className="rounded-2xl bg-red-50 px-4 py-3 text-red-700">{error.msg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
