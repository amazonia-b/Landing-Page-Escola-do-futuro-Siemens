import type { SupabaseClient } from "@supabase/supabase-js";
import type { Say } from "../ui";

export type PageContext = { db: SupabaseClient; say: Say; trackerSchools: { id: string; name: string }[] };

/** Uma página editável. Cada uma tem as próprias tabelas e a própria regra de acesso no banco. */
export type AdminPage = {
  id: string;
  name: string;
  edition: string;
  /** endereço público da página */
  path: string;
  /** função do banco que responde se o usuário logado pode editar esta página */
  accessRpc: string;
  sections: { id: string; label: string; render: (ctx: PageContext) => React.ReactNode }[];
};
