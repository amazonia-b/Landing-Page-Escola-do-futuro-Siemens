"use client";
/** Painel Amazônia B. A segurança está no banco (RLS): sem permissão, nada é lido nem gravado. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { PAGES } from "./pages/registry";
import { btn, card, ghost, inp, type Say } from "./ui";

function Brand({ big = false }: { big?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/amazoniab-arara.png" alt="" className={`w-auto brightness-0 invert ${big ? "h-24" : "h-11"}`} />
      <p className={`font-display font-extrabold leading-[0.9] text-white ${big ? "text-5xl" : "text-xl"}`}>ama<br />zônia B</p>
    </div>
  );
}

export function Panel({ url, anonKey, trackerSchools }: { url: string; anonKey: string; trackerSchools: { id: string; name: string }[] }) {
  const db = useMemo(() => (url && anonKey ? createClient(url, anonKey) : null), [url, anonKey]);
  const [user, setUser] = useState<"loading" | "out" | "in">("loading");
  const [email, setEmail] = useState("");
  const [allowed, setAllowed] = useState<string[]>([]);
  const [pageId, setPageId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [note, setNote] = useState<{ msg: string; bad?: boolean }>({ msg: "" });
  const [busy, setBusy] = useState(false);
  const say = useCallback<Say>((msg, bad) => setNote({ msg, bad }), []);

  const check = useCallback(async () => {
    if (!db) return;
    const { data } = await db.auth.getSession();
    if (!data.session) return setUser("out");
    const ok = await Promise.all(PAGES.map(async (p) => ((await db.rpc(p.accessRpc)).data === true ? p.id : "")));
    setEmail(data.session.user.email ?? "");
    setAllowed(ok.filter(Boolean));
    setUser("in");
  }, [db]);
  useEffect(() => { void Promise.resolve().then(check); }, [check]);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await db!.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    setBusy(false);
    if (error) {
      // o código do Supabase separa senha errada de outros bloqueios
      const why = error.code === "invalid_credentials" ? "E-mail ou senha não conferem." : error.code === "email_not_confirmed" ? "Este e-mail ainda não foi confirmado no Supabase." : `Não foi possível entrar (${error.code ?? error.message}).`;
      return say(why, true);
    }
    say(""); await check();
  }
  const logout = async () => { await db!.auth.signOut(); say(""); setUser("out"); };

  const pages = PAGES.filter((p) => allowed.includes(p.id));
  const page = pages.find((p) => p.id === pageId) ?? pages[0];
  const section = page?.sections.find((s) => s.id === sectionId) ?? page?.sections[0];
  const message = (
    <p role="status" aria-live="polite" className={note.msg ? `mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${note.bad ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}` : "sr-only"}>{note.msg}</p>
  );

  if (!db || user !== "in") {
    return (
      <main className="grid min-h-screen bg-stone-50 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-amz p-8 lg:p-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/amazoniab-arara.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-10 hidden h-[75%] w-auto opacity-20 brightness-0 invert lg:block" />
          <Brand big />
          <p className="relative max-w-sm font-display text-2xl font-bold leading-snug text-amz-night lg:text-3xl">O lugar de cuidar das páginas dos projetos.</p>
        </div>
        <div className="flex items-center justify-center p-6 lg:p-14">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-extrabold text-amz-night">Painel da equipe</h1>
            {!db ? (
              <p className={`${card} mt-6`}>O painel ainda não está ligado ao banco. Preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.</p>
            ) : user === "loading" ? <p className="mt-6">Carregando…</p> : (
              <form onSubmit={login} className="mt-6 space-y-4">
                <label className="block text-sm font-semibold">E-mail<input name="email" type="email" required autoComplete="username" className={inp} /></label>
                <label className="block text-sm font-semibold">Senha<input name="password" type="password" required autoComplete="current-password" className={inp} /></label>
                <button disabled={busy} className={`${btn} w-full py-3`}>{busy ? "Entrando…" : "Entrar"}</button>
              </form>
            )}
            {message}
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="flex flex-col gap-6 bg-amz-night p-5 text-white lg:sticky lg:top-0 lg:h-screen">
        <Brand />
        <nav aria-label="Páginas">
          <h2 className="text-sm font-semibold text-white/60">Páginas</h2>
          <ul className="mt-2 flex gap-2 overflow-x-auto lg:flex-col">
            {pages.map((p) => (
              <li key={p.id} className="shrink-0">
                <button onClick={() => { setPageId(p.id); setSectionId(""); say(""); }} aria-current={p.id === page?.id ? "page" : undefined}
                  className={`w-full rounded-xl px-4 py-3 text-left transition ${p.id === page?.id ? "bg-amz text-amz-night" : "hover:bg-white/10"}`}>
                  <span className="block text-sm font-bold">{p.name}</span>
                  <span className="block text-xs opacity-75">{p.edition}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4 lg:mt-auto">
          <span className="min-w-0 truncate text-xs text-white/70">{email}</span>
          <button onClick={logout} className="shrink-0 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold hover:bg-white hover:text-amz-night">Sair</button>
        </div>
      </aside>

      <main className="min-w-0 px-5 py-8 lg:px-10">
        {!page || !section ? (
          <div className={card}><p>Esta conta não tem acesso a nenhuma página. Peça a liberação a quem administra o projeto.</p><button onClick={logout} className={`${ghost} mt-3`}>Sair</button></div>
        ) : (
          <div className="mx-auto max-w-5xl">
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-amz-night">{page.name}</h1>
                <p className="mt-1 text-sm text-muted">{page.edition}. O que for salvo aparece na página em até 5 minutos.</p>
              </div>
              <a href={page.path} target="_blank" rel="noopener noreferrer" className={ghost}>Ver a página</a>
            </header>
            <nav aria-label="Seções" className="mt-6 flex gap-1 overflow-x-auto border-b border-stone-200">
              {page.sections.map((s) => (
                <button key={s.id} onClick={() => { setSectionId(s.id); say(""); }} aria-current={s.id === section.id ? "true" : undefined}
                  className={`shrink-0 border-b-4 px-4 py-3 text-sm font-bold transition ${s.id === section.id ? "border-amz text-amz-night" : "border-transparent text-muted hover:text-amz-night"}`}>{s.label}</button>
              ))}
            </nav>
            {message}
            <div key={`${page.id}/${section.id}`} className="mt-6">{section.render({ db, say, trackerSchools })}</div>
          </div>
        )}
      </main>
    </div>
  );
}
