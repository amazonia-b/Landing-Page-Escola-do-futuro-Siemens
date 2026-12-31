"use client";
/** Lista editável de uma tabela. Serve para qualquer página do painel. */
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { btn, card, ghost, inp, type Say } from "./ui";

export type Row = Record<string, unknown> & { id?: string | number };
export type Field = { key: string; label: string; type?: "text" | "date" | "number" | "select"; options?: { value: string; label: string }[] };

export function RecordList({ db, say, table, order, title, fields, defaults, warn }: { db: SupabaseClient; say: Say; table: string; order: string; title: string; fields: Field[]; defaults?: Row; warn?: (r: Row) => string | null }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [adding, setAdding] = useState(false);
  const load = useCallback(async () => {
    const { data, error } = await db.from(table).select("*").order(order);
    if (error) return say("Não foi possível carregar.", true);
    setRows(data as Row[]); setAdding(false);
  }, [db, table, order, say]);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function save(e: React.FormEvent<HTMLFormElement>, id?: Row["id"]) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const values = Object.fromEntries(fields.map((x) => {
      const v = String(f.get(x.key) ?? "").trim();
      return [x.key, v === "" ? (x.key === "city" ? "" : x.key === "sort" ? 0 : null) : x.type === "number" ? Number(v) : v];
    }));
    const { error } = id === undefined ? await db.from(table).insert(values) : await db.from(table).update(values).eq("id", id);
    if (error) return say("Não foi possível salvar. Confira os campos obrigatórios e a ordem das datas.", true);
    say("Salvo."); await load();
  }
  async function remove(r: Row) {
    if (!window.confirm(`Excluir "${String(r[title])}"? Não dá para desfazer.`)) return;
    const { error } = await db.from(table).delete().eq("id", r.id!);
    if (error) return say("Não foi possível excluir.", true);
    say("Excluído."); await load();
  }

  return (
    <div className="space-y-3">
      {[...rows, ...(adding ? [{ ...defaults } as Row] : [])].map((r) => (
        <details key={r.id ?? "novo"} open={r.id === undefined} className={card}>
          <summary className="cursor-pointer font-bold text-amz-night">{String(r[title] ?? "Novo cadastro")}{warn && r.id !== undefined && warn(r) && <span className="ml-2 text-sm font-semibold text-red-700">{warn(r)}</span>}</summary>
          <form onSubmit={(e) => save(e, r.id)} className="mt-3 grid gap-3 sm:grid-cols-2">
            {fields.map((x) => (
              <label key={x.key} className="text-sm font-semibold">{x.label}
                {x.type === "select" ? (
                  <select name={x.key} defaultValue={String(r[x.key] ?? "")} className={inp}>{x.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
                ) : <input name={x.key} type={x.type ?? "text"} min={x.type === "number" ? 0 : undefined} defaultValue={String(r[x.key] ?? "")} className={inp} />}
              </label>
            ))}
            <div className="flex gap-2 sm:col-span-2"><button className={btn}>Salvar</button>{r.id !== undefined && <button type="button" onClick={() => remove(r)} className={ghost}>Excluir</button>}</div>
          </form>
        </details>
      ))}
      <button onClick={() => setAdding(true)} disabled={adding} className={btn}>Adicionar</button>
    </div>
  );
}
