import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Política de Privacidade — Escolas do Futuro" };

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-20">
      <Link href="/" className="font-semibold text-forest-3 underline">Voltar à página</Link>
      <h1 className="mt-6 text-4xl font-extrabold text-forest">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-muted">Versão preliminar, para revisão jurídica da Amazônia B e do Instituto Ecoleta.</p>
      <div className="mt-8 space-y-4 leading-relaxed [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-forest">
        <p>Explicamos aqui como tratamos os dados pessoais enviados nesta página, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
        <h2>Quais dados coletamos</h2>
        <p>Os informados no formulário de participação: nome e e-mail do contato, além de informações sobre o voluntariado (nome sugerido, forma de participação, número de participantes, escola ou data de interesse).</p>
        <h2>Para que usamos</h2>
        <p>Para organizar a participação da empresa no projeto e responder ao contato. Não vendemos os dados.</p>
        <h2>Base legal e compartilhamento</h2>
        <p>Consentimento (art. 7º, I). Os dados são vistos pela equipe do projeto e processados pelos provedores de hospedagem e de e-mail necessários ao funcionamento da página (inclusive o banco de dados do projeto).</p>
        <h2>Prazo e direitos</h2>
        <p>Guardamos os dados enquanto durar a organização da participação ou até o pedido de exclusão. Você pode pedir acesso, correção, exclusão ou revogar o consentimento pelos canais oficiais da Amazônia B.</p>
        <h2>Cookies</h2>
        <p>Esta página não usa cookies de rastreamento nem scripts de publicidade.</p>
      </div>
    </main>
  );
}
