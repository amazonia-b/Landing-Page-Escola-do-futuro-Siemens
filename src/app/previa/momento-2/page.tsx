import { notFound } from "next/navigation";
import { MomentTwo } from "@/components/m2/MomentTwo";
import { loadContent } from "@/lib/content";
import { loadReadings } from "@/lib/tracker";

export const metadata = { robots: { index: false, follow: false } };
export const revalidate = 300;

export default async function Preview() {
  if (process.env.NODE_ENV === "production" && process.env.PREVIEW_M2 !== "1") notFound();
  const content = await loadContent();
  return <MomentTwo content={content} readings={await loadReadings(content.schools)} />;
}
