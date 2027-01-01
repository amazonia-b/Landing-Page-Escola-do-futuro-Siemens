"use client";
import { useEffect, useRef } from "react";

/** Janela acessível (ESC fecha, foco preso) para ampliar fotos e peças. */
export function Dialog({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[94svh] w-[min(94vw,900px)] rounded-3xl bg-white p-0 text-ink backdrop:bg-forest/90">
      <div className="sticky top-0 z-10 h-0">
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-forest text-xl text-white">✕</button>
      </div>
      {children}
    </dialog>
  );
}
