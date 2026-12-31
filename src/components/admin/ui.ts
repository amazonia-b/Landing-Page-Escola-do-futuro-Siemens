/** Aparência e tipos comuns a todas as páginas do painel. */
export type Say = (msg: string, bad?: boolean) => void;

export const inp = "mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-normal text-ink outline-none transition focus:border-amz focus:ring-4 focus:ring-amz/25";
export const btn = "rounded-xl bg-amz px-5 py-2.5 text-sm font-bold text-amz-night transition hover:bg-amz-2 disabled:opacity-50";
export const ghost = "rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-amz-night transition hover:border-amz-night";
export const card = "rounded-2xl border border-stone-200 bg-white p-5";
