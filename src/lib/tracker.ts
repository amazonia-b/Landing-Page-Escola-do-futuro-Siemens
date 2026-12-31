import "server-only";
import { z } from "zod";
import type { School } from "@/content/site";

/**
 * Lê os registros da plataforma de acompanhamento (BioTracker).
 * Só no servidor, só registros APROVADOS e só das escolas da edição Siemens.
 */
const APP_ID = "6977751f6b540d07ba2ba852";
const URL_ = `https://biotrackeramazoniab.online/api/apps/${APP_ID}/entities/Collection`;

const num = z.number().finite().nonnegative().nullish().transform((v) => v ?? 0);
const row = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}/),
  school_id: z.string(),
  approval_status: z.string().nullish(),
  is_sample: z.boolean().nullish(),
  organic_waste_kg: num, water_liters: num, biogas_m3: num, co2_avoided_kg: num, biofertilizer_liters: num,
});

export interface Reading { schoolId: string; month: string; date: string; kg: number; bio: number; gas: number; co2: number }

export async function loadReadings(schools: School[]): Promise<Reading[]> {
  const ids = new Set(schools.map((s) => s.trackerId).filter(Boolean));
  if (!ids.size) return [];
  try {
    const r = await fetch(URL_, { headers: { "X-App-Id": APP_ID }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8_000) });
    if (!r.ok) return [];
    const data: unknown = await r.json();
    if (!Array.isArray(data)) return [];
    return data.flatMap((item) => {
      const p = row.safeParse(item);
      if (!p.success) return [];
      const x = p.data;
      if (x.approval_status !== "approved" || x.is_sample || !ids.has(x.school_id)) return [];
      const school = schools.find((s) => s.trackerId === x.school_id)!;
      return [{ schoolId: school.id, month: x.date.slice(0, 7), date: x.date.slice(0, 10), kg: x.organic_waste_kg, bio: x.biofertilizer_liters, gas: x.biogas_m3, co2: x.co2_avoided_kg }];
    });
  } catch {
    return [];
  }
}

/** Nomes e ids das escolas na plataforma, para o painel oferecer a ligação. */
export async function loadTrackerSchools(): Promise<{ id: string; name: string }[]> {
  try {
    const r = await fetch(URL_.replace("Collection", "School"), { headers: { "X-App-Id": APP_ID }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8_000) });
    const list = z.array(z.object({ id: z.string(), name: z.string() })).safeParse(await r.json());
    return list.success ? list.data : [];
  } catch {
    return [];
  }
}
