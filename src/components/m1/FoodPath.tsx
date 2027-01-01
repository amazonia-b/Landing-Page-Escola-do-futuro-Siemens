"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FOOD_PATH } from "@/content/site";
import { useSoftReducedMotion } from "@/lib/motion";

const ABOUT = [
  "É onde o alimento começa: plantado, cuidado e colhido.",
  "No Amazonas, muito do que se come viaja pelo rio.",
  "O alimento chega, é escolhido e segue viagem.",
  "Vira merenda. Aproveitar bem é o primeiro passo contra o desperdício.",
  "O que o estudante aprende na escola chega à família.",
];
const SECONDS = 4.5;
/** vídeo de cada parada, na ordem de FOOD_PATH (arquivos em /public/media/video) */
const CLIPS = ["produtor", "barco", "feira", "cozinha", "casa"];

/** Do produtor até a casa: um vídeo real ao fundo de cada parada e as paradas avançando sozinhas ou ao toque. */
export function FoodPath() {
  const ref = useRef<HTMLDivElement>(null);
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});
  const reduce = useSoftReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const [stop, setStop] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused && !reduce;

  useEffect(() => {
    for (const file of CLIPS) {
      const v = videos.current[file];
      if (!v) continue;
      // tocar numa parada pausa o avanço automático, mas o vídeo dela continua
      if (file === CLIPS[stop] && inView && !reduce) v.play().catch(() => {});
      else v.pause();
    }
  }, [stop, inView, reduce]);
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStop((s) => (s + 1) % FOOD_PATH.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [running, stop]);

  return (
    <div ref={ref} className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-forest text-white">
      {CLIPS.map((file) => (
        <video key={file} ref={(v) => { videos.current[file] = v; }} className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-700 ${file === CLIPS[stop] ? "opacity-100" : "opacity-0"}`}
          src={`/media/video/${file}.mp4`} poster={`/media/video/${file}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(4,20,12,0.95)_0%,rgba(4,20,12,0.5)_55%,rgba(4,20,12,0.2)_100%)]" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-20 sm:px-8 sm:pb-14">
        <h3 className="text-xl font-bold text-flame sm:text-2xl">O caminho do alimento</h3>
        <div className="mt-3 min-h-52 sm:min-h-56" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="wait">
            <motion.div key={stop} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.35 }}>
              <p className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl">{FOOD_PATH[stop]}</p>
              <p className="mt-4 max-w-xl text-lg text-white/90 sm:text-2xl">{ABOUT[stop]}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <ol className="mt-6 grid grid-cols-5 gap-1.5 sm:gap-4">
          {FOOD_PATH.map((f, i) => (
            <li key={f}>
              <button type="button" onClick={() => { setStop(i); setPaused(true); }} aria-current={i === stop ? "step" : undefined} aria-label={f} className="group w-full py-3 text-left">
                <span className="block h-1.5 overflow-hidden rounded-full bg-white/30">
                  {/* a barra da parada atual enche até a próxima */}
                  <motion.span key={`${i === stop}-${running}`} className="block h-full origin-left bg-flame"
                    initial={{ scaleX: i < stop || (i === stop && !running) ? 1 : 0 }} animate={{ scaleX: i <= stop ? 1 : 0 }}
                    transition={{ duration: i === stop && running ? SECONDS : 0.2, ease: "linear" }} />
                </span>
                <span className={`mt-3 hidden text-sm font-bold leading-tight transition sm:block ${i === stop ? "text-white" : "text-white/60 group-hover:text-white"}`}>{f}</span>
              </button>
            </li>
          ))}
        </ol>
        {!reduce && (
          <button type="button" onClick={() => setPaused((p) => !p)} className="mt-2 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold transition hover:bg-white hover:text-forest">{paused ? "Continuar" : "Pausar"}</button>
        )}
      </div>
    </div>
  );
}
