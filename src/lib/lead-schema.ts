import { z } from "zod";

export const PARTICIPATION = ["Voluntariado", "Palestra da direção", "As duas"] as const;

const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
const text = (min: number, max: number, msg: string) => z.string().transform(clean).pipe(z.string().min(min, msg).max(max, "Texto muito longo."));

export const leadSchema = z.object({
  volunteerName: text(2, 80, "Escreva o nome sugerido para o voluntariado."),
  participation: z.enum(PARTICIPATION, { message: "Escolha a forma de participação." }),
  people: z.coerce.number().int().min(1, "Informe o número de participantes.").max(10_000, "Número muito alto."),
  interest: text(0, 120, "").optional().default(""),
  name: text(2, 120, "Informe seu nome."),
  email: z.string().transform((s) => clean(s).toLowerCase()).pipe(z.string().max(254).email("Informe um e-mail válido.")),
  consent: z.literal(true, { message: "É preciso concordar com a Política de Privacidade." }),
  website: z.string().max(0).optional().default(""), // armadilha para robôs: deve ficar vazio
  t: z.number().int().optional(),
});
export type Lead = z.infer<typeof leadSchema>;
