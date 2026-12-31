import type { Metadata } from "next";
import { Panel } from "@/components/admin/Panel";
import { loadTrackerSchools } from "@/lib/tracker";

export const metadata: Metadata = { title: "Painel Amazônia B", robots: { index: false, follow: false } };
export const revalidate = 3600;

export default async function Painel() {
  return (
    <Panel url={process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""} anonKey={process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""} trackerSchools={await loadTrackerSchools()} />
  );
}
