"use client";
import { useEffect } from "react";

/** Ao recarregar, a página volta ao início. Links com âncora abertos pela primeira vez continuam valendo. */
export function StartAtTop() {
  useEffect(() => {
    // fica gravado no histórico: o navegador não restaura a posição na próxima recarga
    window.history.scrollRestoration = "manual";
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload") return;
    const top = () => {
      if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    top();
    if (document.readyState === "complete") return;
    window.addEventListener("load", top, { once: true });
    return () => window.removeEventListener("load", top);
  }, []);
  return null;
}
