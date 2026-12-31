import type { KitArt } from "@/content/site";

/** Simulações das peças com as duas marcas, usadas até as artes finais chegarem. */
const EF = "/brand/logo.webp";
const SI = "/brand/siemens.svg";

function Marca({ src, x, y, w, h }: { src: string; x: number; y: number; w: number; h: number }) {
  return <image href={src} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid meet" />;
}
const Sombra = ({ cx = 200, cy = 272, rx = 130 }) => <ellipse cx={cx} cy={cy} rx={rx} ry="10" fill="#000" opacity=".35" filter="url(#kit-blur)" />;

export function KitDrawing({ art }: { art: KitArt }) {
  return (
    <svg viewBox="0 0 400 290" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id="kit-blur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6" /></filter>
        <linearGradient id="kit-pano" x1="0" x2="1">
          <stop offset="0" stopColor="#cfd8d3" /><stop offset=".22" stopColor="#ffffff" /><stop offset=".52" stopColor="#eef2ef" /><stop offset=".78" stopColor="#ffffff" /><stop offset="1" stopColor="#c6d0ca" />
        </linearGradient>
        <linearGradient id="kit-verde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7a52" /><stop offset="1" stopColor="#123828" /></linearGradient>
        <linearGradient id="kit-bolsa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a524e" /><stop offset=".35" stopColor="#1c211f" /><stop offset="1" stopColor="#050706" /></linearGradient>
        <linearGradient id="kit-tubo" x1="0" x2="1"><stop offset="0" stopColor="#b9780a" /><stop offset=".5" stopColor="#ffd33d" /><stop offset="1" stopColor="#c98a10" /></linearGradient>
      </defs>

      {art === "camisa" && (
        <g>
          <Sombra rx={105} />
          <path d="M140 30 88 48 44 112l40 26 24-30v154c0 6 4 10 10 10h164c6 0 10-4 10-10V108l24 30 40-26-44-64-52-18c-10 30-110 30-120 0Z" fill="url(#kit-pano)" />
          <path d="M140 30c10 30 110 30 120 0-6 46-114 46-120 0Z" fill="#0f6f78" />
          <path d="M44 112l40 26 7-9-41-27ZM356 112l-40 26-7-9 41-27Z" fill="#0f6f78" />
          <path d="M108 108c6 40 4 110 0 154M292 108c-6 40-4 110 0 154M108 108l20-22M292 108l-20-22" stroke="#9fb0a6" strokeWidth="2" fill="none" opacity=".6" />
          <Marca src={EF} x={150} y={108} w={100} h={62} />
          <rect x="172" y="188" width="56" height="1.5" fill="#9fb0a6" />
          <Marca src={SI} x={160} y={204} w={80} h={24} />
        </g>
      )}

      {art === "backdrop" && (
        <g>
          <Sombra cy={274} rx={170} />
          <path d="M48 20v248M352 20v248M30 270h36M334 270h36" stroke="#9aa6a0" strokeWidth="6" strokeLinecap="round" />
          <rect x="40" y="20" width="320" height="224" rx="3" fill="url(#kit-pano)" />
          {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => {
            const x = 56 + c * 100 + (r % 2) * 14;
            return (r + c) % 2 ? <Marca key={`${r}-${c}`} src={SI} x={x} y={42 + r * 52} w={76} h={24} /> : <Marca key={`${r}-${c}`} src={EF} x={x} y={32 + r * 52} w={76} h={44} />;
          }))}
          <path d="M40 20h320" stroke="#9aa6a0" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}

      {art === "telas" && (
        <g>
          <Sombra cy={268} rx={185} />
          <path d="M70 44h296v186" stroke="#c98a10" strokeWidth="6" fill="none" />
          <g><rect x="74" y="66" width="84" height="138" fill="url(#kit-verde)" /><rect x="84" y="76" width="64" height="42" rx="4" fill="#fff" /><Marca src={EF} x={90} y={79} w={52} h={36} /><path d="M92 134h48M92 146h36M92 158h44" stroke="#9fe0a3" strokeWidth="4" strokeLinecap="round" /></g>
          <g><rect x="262" y="66" width="84" height="138" fill="url(#kit-pano)" /><Marca src={SI} x={272} y={80} w={64} h={22} /><circle cx="304" cy="150" r="30" fill="none" stroke="#5eba64" strokeWidth="6" strokeDasharray="44 14" /><path d="M304 138c8 8 10 14 6 20a9 9 0 0 1-14-2c-1-7 5-10 8-18Z" fill="#ffb224" /></g>
          <path d="M34 260V72h320v188" stroke="url(#kit-tubo)" strokeWidth="9" fill="none" strokeLinejoin="round" />
          <path d="M34 72 70 44M354 72l12-28" stroke="url(#kit-tubo)" strokeWidth="7" />
          <path d="M70 258c-18-44 26-66 130-66s150 22 132 66c-4 10-258 10-262 0Z" fill="url(#kit-bolsa)" />
          <path d="M92 220c40-20 150-24 214 0" stroke="#69736d" strokeWidth="3" fill="none" opacity=".7" />
          <path d="M112 142h48l-16 24v40h-16v-40Z" fill="url(#kit-bolsa)" /><ellipse cx="136" cy="142" rx="24" ry="7" fill="#000" stroke="#59625d" strokeWidth="3" />
        </g>
      )}

      {art === "instagram" && (
        <g>
          <Sombra cy={274} rx={120} />
          <path d="M88 262h224l14 14H74Z" fill="#8a5a2b" />
          <path fillRule="evenodd" fill="url(#kit-verde)" d="M92 14h216a16 16 0 0 1 16 16v232H76V30a16 16 0 0 1 16-16Zm16 58v138h184V72Z" />
          <rect x="108" y="72" width="184" height="138" fill="#ffffff" opacity=".08" />
          <path d="m108 150 70-78h34l-104 116Z" fill="#fff" opacity=".07" />
          <rect x="132" y="24" width="136" height="40" rx="8" fill="#fff" />
          <Marca src={EF} x={140} y={27} w={56} h={34} /><Marca src={SI} x={200} y={33} w={60} h={22} />
          <path d="M200 222c10 12 14 20 8 28a11 11 0 0 1-18-3c-1-9 7-13 10-25Z" fill="#ffb224" />
          {[[92, 232, -30], [308, 232, 30], [84, 96, 20], [316, 108, -20], [96, 208, 40], [304, 192, -40]].map(([x, y, r]) => (
            <path key={`${x}-${y}`} d="M0-26C16-12 16 12 0 26-16 12-16-12 0-26Z" fill="#5eba64" stroke="#2f7a52" strokeWidth="2" transform={`translate(${x} ${y}) rotate(${r})`} />
          ))}
        </g>
      )}

      {art === "outras" && (
        <g>
          <Sombra cy={266} rx={160} />
          <path d="M84 100c0-66 82-66 82 0" stroke="#d9c9a3" strokeWidth="9" fill="none" />
          <path d="M60 96h130l10 166H50Z" fill="#eadfc2" />
          <Marca src={EF} x={80} y={128} w={90} h={56} /><Marca src={SI} x={90} y={204} w={70} h={22} />
          <rect x="232" y="98" width="54" height="24" rx="4" fill="#0f6f78" />
          <path d="M236 122h46c0 16 16 16 16 36v96c0 6-4 10-10 10h-58c-6 0-10-4-10-10v-96c0-20 16-20 16-36Z" fill="#4a2c14" />
          <rect x="222" y="172" width="74" height="62" fill="#fff" /><Marca src={EF} x={232} y={176} w={54} h={34} /><Marca src={SI} x={234} y={212} w={50} h={16} />
          <circle cx="340" cy="222" r="40" fill="url(#kit-pano)" /><circle cx="340" cy="222" r="34" fill="none" stroke="#5eba64" strokeWidth="3" /><Marca src={EF} x={314} y={204} w={52} h={36} />
        </g>
      )}
    </svg>
  );
}
