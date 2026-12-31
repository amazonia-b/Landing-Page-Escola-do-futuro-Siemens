"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { btn, card, inp, type Say } from "../../ui";

/** Resumo rápido: o que está no ar e o que espera alguma ação. */
function Numbers({ db, moment }: { db: SupabaseClient; moment: number }) {
  const [n, setN] = useState<(number | null)[]>([null, null, null]);
  useEffect(() => {
    const head = { count: "exact" as const, head: true };
    Promise.all([
      db.from("sie_schools").select("*", head),
      db.from("sie_photos").select("*", head).eq("approved", false),
      db.from("sie_leads").select("*", head),
    ]).then((r) => setN(r.map((x) => x.count)));
  }, [db]);
  const items = [["Momento no ar", moment], ["Escolas cadastradas", n[0]], ["Fotos aguardando aprovação", n[1]], ["Respostas do formulário", n[2]]] as const;
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map(([label, value], i) => (
        <div key={label} className={i === 0 ? "rounded-2xl bg-amz p-5 text-amz-night" : card}>
          <dt className="text-sm font-semibold">{label}</dt>
          <dd className="mt-2 font-display text-4xl font-extrabold">{value ?? "–"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Overview({ db, say }: { db: SupabaseClient; say: Say }) {
  const [cfg, setCfg] = useState<{ moment: number; volunteer_name: string | null; updated_on: string | null } | null>(null);
  useEffect(() => { db.from("sie_config").select("moment,volunteer_name,updated_on").single().then(({ data }) => setCfg(data)); }, [db]);
  if (!cfg) return <p>Carregando…</p>;
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const moment = Number(f.get("moment"));
    if (moment !== cfg!.moment && !window.confirm(`Trocar a página pública para o Momento ${moment}?`)) return;
    const next = { moment, volunteer_name: String(f.get("volunteer_name")).trim() || null, updated_on: String(f.get("updated_on")) || null };
    const { error } = await db.from("sie_config").update(next).eq("id", true);
    if (error) return say("Não foi possível salvar.", true);
    setCfg(next); say("Salvo.");
  }
  return (
    <div className="space-y-4">
    <Numbers db={db} moment={cfg.moment} />
    <form onSubmit={save} className={`${card} max-w-xl space-y-4`}>
      <h3 className="text-lg font-bold text-amz-night">Configurações da página</h3>
      <label className="block text-sm font-semibold">Momento da página
        <select name="moment" defaultValue={cfg.moment} className={inp}><option value={1}>1: entrada (boas-vindas)</option><option value={2}>2: resultados</option></select></label>
      <label className="block text-sm font-semibold">Nome do voluntariado (só depois de aprovado)<input name="volunteer_name" maxLength={80} defaultValue={cfg.volunteer_name ?? ""} className={inp} /></label>
      <label className="block text-sm font-semibold">Números conferidos em<input name="updated_on" type="date" defaultValue={cfg.updated_on ?? ""} className={inp} /></label>
      <button className={btn}>Salvar</button>
    </form>
    </div>
  );
}
