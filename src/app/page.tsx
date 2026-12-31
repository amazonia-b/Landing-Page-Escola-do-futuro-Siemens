import { MomentOne } from "@/components/m1/MomentOne";
import { MomentTwo } from "@/components/m2/MomentTwo";
import { StartAtTop } from "@/components/ui/StartAtTop";
import { loadContent } from "@/lib/content";
import { loadReadings } from "@/lib/tracker";

export const revalidate = 300;

export default async function Home() {
  const content = await loadContent();
  return (
    <>
      <StartAtTop />
      {content.moment === 2 ? <MomentTwo content={content} readings={await loadReadings(content.schools)} /> : <MomentOne content={content} />}
    </>
  );
}
