import { SIEMENS_LOGO } from "@/content/site";

/** Logo oficial quando o arquivo existir; até lá, um espaço reservado (nunca um logo redesenhado). */
export function SiemensLogo({ className = "h-6" }: { className?: string }) {
  if (SIEMENS_LOGO)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={SIEMENS_LOGO} alt="Siemens" className={`w-auto ${className}`} />;
  return <span className="inline-flex items-center rounded-md border border-dashed border-current px-3 py-1 text-sm font-semibold">Logo Siemens</span>;
}
