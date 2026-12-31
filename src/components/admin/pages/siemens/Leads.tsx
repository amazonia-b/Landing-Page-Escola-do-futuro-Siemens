"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { card, type Say } from "../../ui";
import type { Row } from "../../RecordList";

export function Leads({ db, say }: { db: SupabaseClient; say: Say }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  useEffect(() => { db.from("sie_leads").select("*").order("created_at", { ascending: false }).then(({ data, error }) => { if (error) say("Não foi possível carregar.", true); setRows((data as Row[]) ?? []); }); }, [db, say]);
  if (!rows) return <p>Carregando…</p>;
  if (!rows.length) return <p className={card}>Nenhuma resposta do formulário ainda.</p>;
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.id} className={card}>
          <p className="font-bold text-amz-night">{String(r.name)} · {String(r.email)}</p>
          <p className="text-sm">Voluntariado: “{String(r.volunteer_name)}” · {String(r.participation)} · {String(r.people)} pessoas · {String(r.interest || "sem preferência de data")}</p>
          <p className="text-xs text-muted">{new Date(String(r.created_at)).toLocaleString("pt-BR")}</p>
        </li>
      ))}
    </ul>
  );
}
