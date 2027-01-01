"use client";
import { useEffect } from "react";

/** quanto do movimento do touchpad/mouse vira rolagem: menor = mais devagar */
const SPEED = 0.4;
/** maior salto aceito por evento, em pixels (segura o "arremesso" do touchpad) */
const MAX_STEP = 60;

/** Rolagem mais lenta e suave no computador. No celular (toque) nada muda. */
export function SoftWheel() {
  useEffect(() => {
    let target = 0, current = 0, frame = 0;
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const tick = () => {
      current += (target - current) * 0.16;
      const done = Math.abs(target - current) < 0.5;
      window.scrollTo({ top: done ? target : current, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(tick);
    };
    function wheel(e: WheelEvent) {
      // zoom, rolagem lateral e janelas abertas seguem o padrão do navegador
      if (e.defaultPrevented || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || (e.target as Element).closest?.("dialog")) return;
      e.preventDefault();
      if (!frame) target = current = window.scrollY;
      const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const step = Math.sign(px) * Math.min(Math.abs(px) * SPEED, MAX_STEP);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.min(max, Math.max(0, target + step));
      if (!frame) frame = requestAnimationFrame(tick);
    }
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", stop);
    window.addEventListener("pointerdown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("pointerdown", stop);
    };
  }, []);
  return null;
}
