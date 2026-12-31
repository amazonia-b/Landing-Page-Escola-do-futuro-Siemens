"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function Header({ nav }: { nav: { href: string; label: string }[] }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: "-40% 0px -55% 0px" });
    nav.forEach((n) => { const el = document.getElementById(n.href.slice(1)); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [nav]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const light = solid || open;
  return (
    <header className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${light ? "bg-white shadow-soft" : "bg-transparent"}`}>
      <motion.div aria-hidden style={{ scaleX }} className="absolute inset-x-0 top-0 h-1 origin-left bg-flame" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href={nav[0].href} aria-label="Escolas do Futuro, início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light ? "/brand/logo.webp" : "/brand/logo-branca.webp"} alt="Escolas do Futuro" className="h-11 w-auto" />
        </a>
        <nav aria-label="Principal" className="hidden items-center lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? "true" : undefined}
              className={`relative px-3 py-2 text-sm font-medium ${light ? "text-ink/80 hover:text-forest" : "text-white/85 hover:text-white"}`}>
              {n.label}
              {active === n.href && <motion.span layoutId="navline" className="absolute inset-x-3 bottom-0 h-0.5 rounded bg-flame" />}
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className={`rounded-full border px-4 py-2 text-sm font-bold lg:hidden ${light ? "border-forest/30 text-forest" : "border-white/50 text-white"}`}>
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      {open && (
        <motion.nav id="menu" aria-label="Menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="max-h-[calc(100svh-4rem)] overflow-y-auto bg-white px-5 pb-6 lg:hidden">
          {nav.map((n, i) => (
            <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              className="block border-b border-forest/10 py-3.5 text-lg font-semibold text-forest">{n.label}</motion.a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}
