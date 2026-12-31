"use client";
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { btn, card, ghost, inp, type Say } from "../../ui";

/** Redesenha a foto antes de enviar: reduz o tamanho e apaga os metadados (inclusive localização). */
async function toWebp(file: File): Promise<Blob> {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1920 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * k); canvas.height = Math.round(img.height * k);
  canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((ok, fail) => canvas.toBlob((b) => (b && b.type === "image/webp" ? ok(b) : fail(new Error("formato"))), "image/webp", 0.82));
}

interface PhotoRow { id: string; path: string; alt: string; approved: boolean; consent: boolean; school_id: string; preview?: string }

export function Photos({ db, say }: { db: SupabaseClient; say: Say }) {
  const [rows, setRows] = useState<PhotoRow[]>([]);
  const [schools, setSchools] = useState<{ id: string; name: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const [s, p] = await Promise.all([db.from("sie_schools").select("id,name").order("name"), db.from("sie_photos").select("*").order("created_at", { ascending: false })]);
    setSchools(s.data ?? []);
    const list = (p.data ?? []) as PhotoRow[];
    // pendentes ficam em área privada; o link de prévia vale 10 minutos
    for (const r of list) r.preview = (await db.storage.from("sie-pendentes").createSignedUrl(r.path, 600)).data?.signedUrl;
    setRows(list);
  }, [db]);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const school_id = String(f.get("school")), alt = String(f.get("alt")).trim();
    const files = f.getAll("files") as File[];
    setBusy(true);
    let sent = 0;
    for (const file of files) {
      try {
        const path = `${school_id}/${crypto.randomUUID()}.webp`;
        const up = await db.storage.from("sie-pendentes").upload(path, await toWebp(file), { contentType: "image/webp" });
        if (up.error) continue;
        const ins = await db.from("sie_photos").insert({ school_id, alt, path });
        if (ins.error) await db.storage.from("sie-pendentes").remove([path]); else sent++;
      } catch { /* arquivo que o navegador não abre (ex.: HEIC) */ }
    }
    setBusy(false); form.reset(); await load();
    say(`${sent} de ${files.length} fotos enviadas. Elas aguardam aprovação.`, sent < files.length);
  }

  async function publish(r: PhotoRow) {
    if (!window.confirm("Confirma que conferiu a autorização de imagem de todas as pessoas desta foto? Ela ficará pública.")) return;
    const file = await db.storage.from("sie-pendentes").download(r.path);
    if (!file.data) return say("Não foi possível ler a foto.", true);
    const up = await db.storage.from("sie-publicas").upload(r.path, file.data, { contentType: "image/webp", upsert: true });
    if (up.error) return say("Não foi possível publicar.", true);
    const { error } = await db.from("sie_photos").update({ consent: true, approved: true }).eq("id", r.id);
    if (error) return say("Não foi possível publicar.", true);
    say("Foto publicada."); await load();
  }
  async function unpublish(r: PhotoRow) {
    const del = await db.storage.from("sie-publicas").remove([r.path]);
    const { error } = await db.from("sie_photos").update({ approved: false }).eq("id", r.id);
    if (del.error || error) return say("Não foi possível retirar. Tente de novo.", true);
    say("Foto retirada da página."); await load();
  }
  async function remove(r: PhotoRow) {
    if (!window.confirm("Excluir esta foto? Não dá para desfazer.")) return;
    const a = await db.storage.from("sie-publicas").remove([r.path]);
    const b = await db.storage.from("sie-pendentes").remove([r.path]);
    if (a.error || b.error) return say("Não foi possível excluir o arquivo.", true);
    await db.from("sie_photos").delete().eq("id", r.id);
    say("Foto excluída."); await load();
  }

  if (!schools.length) return <p className={card}>Cadastre as escolas antes de enviar fotos.</p>;
  return (
    <div className="space-y-4">
      <form onSubmit={upload} className={`${card} grid gap-3 sm:grid-cols-2`}>
        <label className="text-sm font-semibold">Escola<select name="school" required className={inp}>{schools.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <label className="text-sm font-semibold">O que aparece nas fotos<input name="alt" required minLength={3} maxLength={200} className={inp} /></label>
        <label className="text-sm font-semibold sm:col-span-2">Fotos (JPG ou PNG)<input name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple required className={inp} /></label>
        <div><button disabled={busy} className={btn}>{busy ? "Enviando…" : "Enviar para aprovação"}</button></div>
      </form>
      <ul className="grid gap-3 sm:grid-cols-3">
        {rows.map((r) => (
          <li key={r.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.preview} alt={r.alt} className="aspect-square w-full bg-stone-100 object-cover" />
            <div className="space-y-2 p-3">
              <p className="text-sm">{r.alt}</p>
              <p className="text-xs font-bold text-amz-3">{r.approved ? "Publicada" : "Aguardando aprovação"}</p>
              <div className="flex flex-wrap gap-2">
                {r.approved ? <button onClick={() => unpublish(r)} className={ghost}>Retirar</button> : <button onClick={() => publish(r)} className={btn}>Aprovar</button>}
                <button onClick={() => remove(r)} className={ghost}>Excluir</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
