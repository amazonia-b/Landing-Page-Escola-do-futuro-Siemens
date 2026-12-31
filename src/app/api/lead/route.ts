import { NextResponse, type NextRequest } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { sendLeadEmail } from "@/lib/lead-email";

export const runtime = "nodejs";

const MAX_BODY = 4_096;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // por instância; com muito tráfego, usar armazenamento compartilhado

function limited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now); hits.set(key, list);
  if (hits.size > 5_000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch { return false; }
}
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false, error: "Origem não permitida." }, 403);
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ ok: false, error: "Formato inválido." }, 415);
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local").trim();
  if (limited(ip)) return json({ ok: false, error: "Muitas tentativas. Tente de novo em alguns minutos." }, 429);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: "Requisição muito grande." }, 413);
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return json({ ok: false, error: "Formato inválido." }, 400); }

  const parsed = leadSchema.safeParse(data);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    if (first?.path[0] === "website") return json({ ok: true }); // robô
    return json({ ok: false, error: !first?.message || first.message.startsWith("Invalid") ? "Confira os campos do formulário." : first.message, field: String(first?.path[0] ?? "") }, 422);
  }
  const { t, website: _w, consent: _c, ...lead } = parsed.data; void _w; void _c;
  if (t && Date.now() - t < 2_500) return json({ ok: true }); // rápido demais para ser uma pessoa

  // Guarda no banco (se configurado) e avisa por e-mail: basta um dos dois dar certo.
  let delivered = false;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, ""), key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (base && key) {
    try {
      const r = await fetch(`${base}/rest/v1/sie_leads`, {
        method: "POST", signal: AbortSignal.timeout(8_000),
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ volunteer_name: lead.volunteerName, participation: lead.participation, people: lead.people, interest: lead.interest, name: lead.name, email: lead.email }),
      });
      delivered = r.ok;
      if (!r.ok) console.error("[lead] banco respondeu", r.status);
    } catch (e) { console.error("[lead] falha no banco", (e as Error).name); }
  }
  try { delivered = (await sendLeadEmail(lead)) || delivered; } catch (e) { console.error("[lead] falha no envio", (e as Error).name); }
  if (!delivered) return json({ ok: false, error: "Não foi possível enviar agora. Fale com a equipe da Amazônia B." }, 503);
  return json({ ok: true });
}
