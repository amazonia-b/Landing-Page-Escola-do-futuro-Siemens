import Link from "next/link";
import { GENERAL_LP, SOCIAL } from "@/content/site";
import { SiemensLogo } from "./SiemensLogo";

function Block({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="h-4 text-xs font-bold text-ink">{title}</p>
      <div className="flex h-14 items-center gap-4">{children}</div>
    </div>
  );
}
function Mark({ file, alt }: { file: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/brand/regua/${file}.webp`} alt={alt} loading="lazy" className="h-12 w-auto" />;
}

export function Footer() {
  return (
    <footer>
      {/* Régua de marcas: mesma ordem da edição anterior, com a Siemens como patrocinadora. */}
      <div className="bg-white px-5 py-10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-center gap-x-12 gap-y-6">
          <Block><Mark file="lir" alt="Lei de Incentivo à Reciclagem" /></Block>
          <Block title="Patrocínio"><span className="text-river"><SiemensLogo /></span></Block>
          <Block title="Apoio"><Mark file="amazoniab" alt="Amazônia B" /></Block>
          <Block title="Realização"><Mark file="ecoleta" alt="Instituto Ecoleta" /></Block>
          <Block><Mark file="governo" alt="Ministério do Meio Ambiente e Mudança do Clima e Governo do Brasil" /></Block>
        </div>
      </div>
      <div className="bg-forest px-5 py-8 text-center text-sm text-white/75">
        <nav aria-label="Links institucionais" className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold text-white">
          <a href={GENERAL_LP} target="_blank" rel="noopener noreferrer" className="hover:text-flame">Escolas do Futuro</a>
          <Link href="/privacidade" className="hover:text-flame">Política de privacidade</Link>
        </nav>
        <ul aria-label="Redes sociais" className="mt-5 flex flex-wrap justify-center gap-3">
          {SOCIAL.map((s) => (
            <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-white/40 px-5 py-2 font-semibold text-white transition hover:bg-white hover:text-forest">{s.label} da Amazônia B</a></li>
          ))}
        </ul>
        <p className="mt-4">Escolas do Futuro, uma realização Amazônia B e Instituto Ecoleta.</p>
      </div>
    </footer>
  );
}
