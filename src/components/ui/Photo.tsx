/** Foto do acervo em /public/media/fotos (WebP grande + miniatura). Ocupa o contêiner pai. */
export function Photo({ src, alt, sizes = "(min-width:1024px) 50vw, 100vw", className = "", eager = false }: { src: string; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  // endereço completo = foto publicada pelo painel
  const remote = src.startsWith("http");
  const base = `/media/fotos/${src}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={remote ? src : `${base}-sm.webp`} srcSet={remote ? undefined : `${base}-sm.webp 720w, ${base}.webp 1920w`} sizes={sizes} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`} />
  );
}
