import "server-only";
import nodemailer from "nodemailer";
import type { Lead } from "./lead-schema";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Envia por Resend ou SMTP. Sem destinatário ou remetente configurado, retorna false. */
export async function sendLeadEmail(l: Omit<Lead, "consent" | "website" | "t">): Promise<boolean> {
  const to = (process.env.LEAD_NOTIFY_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.LEAD_MAIL_FROM;
  if (!to.length || !from) return false;

  const rows: [string, string][] = [
    ["Nome do voluntariado", l.volunteerName], ["Participação", l.participation], ["Participantes (aprox.)", String(l.people)],
    ["Escola ou data", l.interest || "não informado"], ["Contato", l.name], ["E-mail", l.email],
  ];
  const subject = `Siemens quer participar: ${l.name}`.slice(0, 160);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="color:#123828">Novo interesse em participar (edição Siemens)</h2><table cellpadding="8">${rows.map(([k, v]) => `<tr><td style="color:#3f9a4b;font-weight:700">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table></div>`;

  if (process.env.RESEND_API_KEY) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, reply_to: l.email, subject, html, text }),
    });
    return r.ok;
  }
  if (process.env.SMTP_HOST) {
    const port = Number(process.env.SMTP_PORT || 587);
    const t = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined, connectionTimeout: 8_000, socketTimeout: 10_000 });
    await t.sendMail({ from, to, replyTo: l.email, subject, html, text });
    return true;
  }
  return false;
}
