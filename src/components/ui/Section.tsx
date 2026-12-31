import { Words } from "./Words";
import { Reveal } from "./Reveal";

const tones = { cream: "bg-cream text-ink", white: "bg-white text-ink", mint: "bg-mint text-ink", forest: "bg-forest text-white" };

export function Section({ id, tone = "cream", title, lead, children }: { id?: string; tone?: keyof typeof tones; title?: string; lead?: React.ReactNode; children: React.ReactNode }) {
  const dark = tone === "forest";
  return (
    <section id={id} className={`relative overflow-hidden py-20 sm:py-28 ${tones[tone]}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {title && (
          <header className="max-w-3xl">
            <h2 className={`text-[2rem] font-bold leading-[1.1] sm:text-5xl ${dark ? "text-white" : "text-forest"}`}><Words text={title} /></h2>
            {lead && <Reveal delay={0.15}><p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{lead}</p></Reveal>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
