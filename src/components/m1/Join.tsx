"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { PARTICIPATION } from "@/lib/lead-schema";
import { SIEMENS_LOGO } from "@/content/site";
import { useSoftReducedMotion } from "@/lib/motion";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";

const inp = "mt-1.5 w-full rounded-xl border border-forest/15 bg-mint/50 px-4 py-3.5 text-base font-normal text-ink outline-none transition placeholder:text-muted/70 hover:border-forest/35 focus:border-forest-3 focus:bg-white focus:ring-4 focus:ring-leaf/30 aria-[invalid=true]:border-red-600";
const label = "block text-sm font-semibold text-forest";

const ABOUT: Record<string, { text: string; icon: string }> = {
  "Voluntariado": { text: "Colaboradores apoiam as oficinas no dia do lançamento.", icon: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14 14.3c.6-.2 1.3-.3 2-.3 3 0 5.5 2 5.5 5" },
  "Palestra da direção": { text: "Uma liderança da Siemens conversa com os estudantes.", icon: "M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm-6-3a6 6 0 0 0 12 0M12 17v4m-4 0h8" },
  "As duas": { text: "A equipe apoia as oficinas e a liderança conversa.", icon: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7L12 3Z" },
};

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-forest/10 pt-6 first:border-0 first:pt-0">
      <legend className="float-left mb-4 flex w-full items-center gap-3 text-lg font-bold text-forest">
        <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-forest text-sm text-white">{n}</span>{title}
      </legend>
      <div className="clear-left">{children}</div>
    </fieldset>
  );
}

/** Crachá que se preenche enquanto a pessoa digita. */
function Badge({ volunteer, person, participation }: { volunteer: string; person: string; participation: string }) {
  const reduce = useSoftReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const transform = useMotionTemplate`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -18);
  }
  return (
    <div aria-hidden className="mx-auto flex w-full max-w-xs flex-col items-center" onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <span className="h-16 w-7 bg-[repeating-linear-gradient(135deg,#fcac22_0_8px,#e8970f_8px_16px)] shadow-lg" />
      <span className="-mt-1 h-6 w-12 rounded-md bg-gradient-to-b from-zinc-200 to-zinc-500 shadow" />
      <motion.div style={{ transform }} className="relative -mt-1 w-full overflow-hidden rounded-3xl bg-white text-center text-ink shadow-[0_40px_60px_-20px_rgba(0,0,0,0.6)]">
        <span className="mx-auto mt-3 block h-2.5 w-14 rounded-full bg-forest shadow-inner" />
        <div className="mt-4 flex items-center justify-center gap-4 px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.webp" alt="" className="h-12 w-auto" />
          {SIEMENS_LOGO && <span className="h-9 w-px bg-forest/20" />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {SIEMENS_LOGO && <img src={SIEMENS_LOGO} alt="" className="h-4 w-auto" />}
        </div>
        <div className="px-6 pb-6 pt-7">
          <p className="min-h-16 break-words font-display text-2xl font-extrabold leading-tight text-forest">{volunteer || "Nome do voluntariado"}</p>
          <p className="mt-4 break-words border-t border-dashed border-forest/25 pt-4 text-lg font-semibold">{person || "Seu nome"}</p>
        </div>
        <p className="bg-forest px-4 py-3 text-sm font-bold text-white">{participation || "Escolas do Futuro 2027"}</p>
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.55)_48%,transparent_60%)]" />
      </motion.div>
    </div>
  );
}

export function Join({ volunteerName }: { volunteerName: string | null }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<{ msg: string; field: string }>({ msg: "", field: "" });
  const [volunteer, setVolunteer] = useState("");
  const [person, setPerson] = useState("");
  const [participation, setParticipation] = useState("");
  const [people, setPeople] = useState("");
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const bad = (f: string) => error.field === f || undefined;
  const add = (d: number) => setPeople((v) => String(Math.min(10000, Math.max(1, (Number(v) || 0) + d))));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("sending"); setError({ msg: "", field: "" });
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(fd), consent: fd.get("consent") === "on", t: started.current }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setState("error"); setError({ msg: j.error ?? "Não foi possível enviar agora.", field: j.field ?? "" }); return; }
      setState("ok"); form.reset(); setVolunteer(""); setPerson(""); setParticipation(""); setPeople("");
    } catch { setState("error"); setError({ msg: "Sem conexão. Verifique a internet e tente de novo.", field: "" }); }
  }

  const step = "grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-forest/15 text-2xl text-forest transition hover:bg-forest hover:text-white active:scale-95";

  return (
    <Section id="participe" tone="forest" title={volunteerName ?? "Você gostaria de participar?"} lead="Dê um nome ao voluntariado da Siemens nas escolas.">
      <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:pt-6">
          <Badge volunteer={volunteer} person={person} participation={participation} />
        </div>
        <Reveal>
          <form onSubmit={submit} className="space-y-7 rounded-[2rem] bg-white p-6 text-ink shadow-2xl sm:p-10">
            <Step n={1} title="O voluntariado">
              <label className={label}>Nome que a Siemens quer dar ao voluntariado<input name="volunteerName" required minLength={2} maxLength={80} value={volunteer} onChange={(e) => setVolunteer(e.target.value)} placeholder="Escreva e veja no crachá" className={`${inp} text-lg`} aria-invalid={bad("volunteerName")} /></label>
            </Step>

            <Step n={2} title="Como vocês participam">
              <div role="radiogroup" aria-label="Forma de participação" className="grid gap-3 sm:grid-cols-3">
                {PARTICIPATION.map((p) => (
                  <label key={p} className="cursor-pointer">
                    <input type="radio" name="participation" value={p} required checked={participation === p} onChange={() => setParticipation(p)} className="peer sr-only" />
                    <span className="flex h-full flex-col gap-2 rounded-2xl border-2 border-forest/10 p-4 transition hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-lg peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-flame">
                      <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={ABOUT[p].icon} /></svg>
                      <span className="font-bold leading-tight">{p}</span>
                      <span className="text-sm opacity-80">{ABOUT[p].text}</span>
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="people" className={label}>Quantas pessoas, mais ou menos</label>
                  <div className="mt-1.5 flex items-stretch gap-2">
                    <button type="button" onClick={() => add(-1)} aria-label="Menos uma pessoa" className={step}>−</button>
                    <input id="people" name="people" type="number" inputMode="numeric" required min={1} max={10000} value={people} onChange={(e) => setPeople(e.target.value)} className={`${inp} !mt-0 min-w-0 text-center`} aria-invalid={bad("people")} />
                    <button type="button" onClick={() => add(1)} aria-label="Mais uma pessoa" className={step}>+</button>
                  </div>
                </div>
                <label className={label}>Escola ou data de interesse<input name="interest" maxLength={120} placeholder="Ex.: Escola 02, em agosto" className={inp} /></label>
              </div>
            </Step>

            <Step n={3} title="Seu contato">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>Seu nome<input name="name" required minLength={2} maxLength={120} autoComplete="name" value={person} onChange={(e) => setPerson(e.target.value)} className={inp} aria-invalid={bad("name")} /></label>
                <label className={label}>Seu e-mail<input name="email" type="email" required maxLength={254} autoComplete="email" className={inp} aria-invalid={bad("email")} /></label>
              </div>
              <div aria-hidden className="absolute -left-[9999px]"><label>Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <label className="mt-5 flex items-start gap-3 text-sm text-muted"><input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
                <span>Concordo com o uso dos meus dados para organizar a participação, conforme a <Link href="/privacidade" className="font-semibold text-forest underline">Política de Privacidade</Link>.</span></label>
            </Step>

            <div>
              <button type="submit" disabled={state === "sending"} className="w-full rounded-2xl bg-flame px-7 py-5 text-lg font-bold text-forest shadow-[0_14px_30px_-10px_rgba(252,172,34,0.8)] transition hover:-translate-y-0.5 hover:bg-flame-2 disabled:opacity-60">{state === "sending" ? "Enviando…" : "Quero participar"}</button>
              <div role="status" aria-live="polite" className="mt-3 text-sm font-semibold">
                {state === "ok" && <motion.p initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-2xl bg-mint px-4 py-3 text-forest">Recebemos sua participação. A equipe vai entrar em contato.</motion.p>}
                {state === "error" && <p className="rounded-2xl bg-red-50 px-4 py-3 text-red-700">{error.msg}</p>}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
