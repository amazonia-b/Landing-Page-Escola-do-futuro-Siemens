import "server-only";
import { z } from "zod";
import { DATES, MOMENTS, SCHOOLS, UPDATED_AT, VOLUNTEER_NAME, type School } from "@/content/site";

export type DateRow = (typeof DATES)[number];
export interface Content {
  moment: 1 | 2; volunteerName: string | null; updatedAt: string | null;
  dates: DateRow[]; schools: School[]; moments: (typeof MOMENTS)[number][];
}

const fallback = (): Content => ({ moment: process.env.MOMENTO === "2" ? 2 : 1, volunteerName: VOLUNTEER_NAME, updatedAt: UPDATED_AT, dates: DATES, schools: SCHOOLS, moments: MOMENTS });

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const count = z.number().int().nonnegative().nullable();
const config = z.array(z.object({ moment: z.union([z.literal(1), z.literal(2)]), volunteer_name: z.string().nullable(), updated_on: day.nullable() }));
const dates = z.array(z.object({ school: z.string(), install_start: day, install_end: day, launch: day }));
const schools = z.array(z.object({
  id: z.string(), name: z.string(), city: z.string(), stage: z.enum(["Em instalação", "Aguardando produção de gás", "Teste de chama realizado", "Em operação"]),
  tracker_id: z.string().nullable(), installed_at: day.nullable(), launched_at: day.nullable(), flame_at: day.nullable(), workshops: count, trained: count, volunteers: count,
}));
const photos = z.array(z.object({ path: z.string().regex(/^[a-z0-9/_-]+\.webp$/i), alt: z.string(), quote: z.string().nullable(), school_id: z.string() }));

/** Conteúdo editável. Vem do Supabase (painel); sem banco ou com falha, usa src/content/site.ts. */
export async function loadContent(): Promise<Content> {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, ""), key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!base || !key) return fallback();
  const get = async (q: string) => {
    const r = await fetch(`${base}/rest/v1/${q}`, { headers: { apikey: key }, next: { revalidate: 300 }, signal: AbortSignal.timeout(5_000) });
    if (!r.ok) throw new Error(`banco respondeu ${r.status}`);
    return r.json();
  };
  try {
    const [c, d, s, p] = await Promise.all([
      get("sie_config?select=moment,volunteer_name,updated_on"),
      get("sie_dates?select=*&order=sort"),
      get("sie_schools?select=*&order=sort,name"),
      // o filtro repete a regra do banco: só foto aprovada e com autorização
      get("sie_photos?select=path,alt,quote,school_id&approved=is.true&consent=is.true&order=created_at.desc"),
    ]);
    const cfg = config.parse(c)[0];
    const list = schools.parse(s).map((x) => ({ id: x.id, name: x.name, city: x.city, stage: x.stage, photo: null as string | null, trackerId: x.tracker_id, installedAt: x.installed_at, launchedAt: x.launched_at, flameAt: x.flame_at, workshops: x.workshops, trained: x.trained, volunteers: x.volunteers }));
    const moments = photos.parse(p).map((x) => ({ src: `${base}/storage/v1/object/public/sie-publicas/${x.path}`, alt: x.alt, schoolId: x.school_id, quote: x.quote ?? undefined }));
    for (const school of list) school.photo = moments.find((m) => m.schoolId === school.id)?.src ?? null;
    const rows = dates.parse(d);
    return {
      moment: cfg?.moment ?? 1, volunteerName: cfg?.volunteer_name || null, updatedAt: cfg?.updated_on ?? null,
      dates: rows.length ? rows.map((x) => ({ school: x.school, install: [x.install_start, x.install_end], launch: x.launch })) : DATES,
      schools: list, moments,
    };
  } catch (e) {
    console.error("[conteudo]", (e as Error).message);
    return fallback();
  }
}
