# Escolas do Futuro · Edição Siemens 2027

Página da edição Siemens do **Escolas do Futuro**, projeto que leva biodigestores e educação ambiental a escolas do Amazonas, com o painel onde a equipe da Amazônia B atualiza o conteúdo.

São dois momentos no mesmo endereço:

| Momento | Quando | O que mostra |
| --- | --- | --- |
| 1. Entrada | A partir da reunião de 15/01/2027 | Proposta, enxoval, o que já foi feito, como funciona, datas, oficinas e formulário |
| 2. Resultados | Depois dos primeiros dados validados | Indicadores, escolas, linha do tempo, melhores momentos, voluntariado e relatório |

A troca é uma decisão da equipe, feita no painel.

## Como rodar

Precisa de Node.js 20.9 ou mais novo.

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Endereço | O que é |
| --- | --- |
| http://localhost:3000 | A página pública |
| http://localhost:3000/previa/momento-2 | Prévia do Momento 2 |
| http://localhost:3000/painel | Painel da equipe |

Antes de abrir um PR: `npm run lint` e `npm run build`.

A página funciona sem nenhuma variável preenchida: nesse caso usa o conteúdo de `src/content/site.ts`, e o formulário e o painel ficam desligados.

## Variáveis de ambiente

Ficam no `.env.local` (nunca vai para o Git) e, em produção, no projeto da Vercel. A lista completa, comentada, está em [`.env.example`](.env.example).

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ligar a página e o painel ao banco |
| `SUPABASE_SERVICE_ROLE_KEY` | Guardar as respostas do formulário. Dá acesso total ao banco: só no servidor |
| `SMTP_*` ou `RESEND_API_KEY` | Enviar o e-mail do formulário |
| `LEAD_NOTIFY_TO` e `LEAD_MAIL_FROM` | Quem recebe e quem envia |
| `ALLOW_INDEX` | `1` libera os buscadores. Manter `0` até a Siemens aprovar |

Configure as variáveis na Vercel **antes** da publicação: o endereço do banco entra nas regras de segurança da página no momento do build.

## Banco de dados

1. Rode [`supabase/setup.sql`](supabase/setup.sql) no SQL Editor do Supabase. Pode rodar mais de uma vez. Cria somente objetos com prefixo `sie_` e os buckets `sie-pendentes` e `sie-publicas`.
2. Crie o usuário em Authentication > Users (ou use um que já exista).
3. Libere o acesso ao painel:

   ```sql
   insert into public.sie_admins (user_id)
   select id from auth.users where email = 'email-da-pessoa';
   ```

O projeto do Supabase é compartilhado com outros sistemas: antes de desligar o cadastro público (Sign ups), confira se nenhum deles depende disso.

## Painel da equipe

Em `/painel`, com a identidade da Amazônia B: momento da página, datas, escolas e etapas, fotos com aprovação e respostas do formulário. O que for salvo aparece na página em até 5 minutos, sem PR.

O painel foi feito para reunir várias páginas. Para incluir outra:

1. Crie `src/components/admin/pages/<nome>` exportando um `AdminPage` (veja `pages/siemens`).
2. Registre em `src/components/admin/pages/registry.ts`.

Cada página tem as próprias tabelas e a própria regra de acesso no banco.

## Números automáticos

`src/lib/tracker.ts` lê a plataforma de acompanhamento dos biodigestores no servidor, a cada 1 hora, só com registros aprovados das escolas ligadas no painel.

## Regras de conteúdo

- Número sem registro aparece como "Em breve", nunca estimado.
- Foto só entra com a autorização de imagem conferida.
- Fotos de 2026 levam a legenda "Registro do Escolas do Futuro em 2026".
- Simulações das peças com a marca ficam identificadas como sujeitas à aprovação da Siemens.

## Onde está cada coisa

```
src/
  app/                 rotas: página, painel, privacidade e API do formulário
  components/
    m1/                seções do Momento 1
    m2/                Momento 2
    bio/               biodigestor interativo
    admin/             painel
    ui/                peças reaproveitadas
  content/             textos e dados editáveis
  lib/                 banco, plataforma de acompanhamento e e-mail
public/
  brand/               logos e régua
  media/               fotos e vídeos
supabase/setup.sql     banco do painel
```

Feito com Next.js 16, React 19, Tailwind 4, Framer Motion e Supabase.

## Origem da mídia

- `public/media/fotos`: acervo 2026 da página geral do Escolas do Futuro.
- `public/media/video/abertura*.mp4`: trechos sem áudio do filme institucional.
- `public/media/video/{produtor,barco,feira,cozinha,casa}.mp4`: caminho do alimento, recortes do acervo (filme institucional, compostagem e ação do Guardiões).
- `public/media/enxoval/`: fotos geradas por IA no Canva, com os logos aplicados; são simulações.
- `public/media/telas/`: artes das telas do biodigestor adaptadas para a Siemens.
- `public/media/video/espaco.mp4`: aparenta ter sido gerado por IA e aparece como ilustração. **Substituir por gravação real.**
- `public/media/biodigestor`: arte do biodigestor interativo da página geral.
- `public/brand/siemens.svg`: versão provisória do Wikimedia Commons. **Substituir pelo arquivo oficial.**
- Régua: recortes da edição anterior. **Substituir pelo arquivo final.**

## Pendências

- [ ] Logo oficial e artes da Siemens para o enxoval
- [ ] Aprovação da Siemens: logo em branco na abertura, simulações e fala do educador
- [ ] Revisar as datas: as escolas 02 a 06 têm menos de 30 dias entre instalação e lançamento
- [ ] Nomes e municípios das escolas
- [ ] Links das redes sociais
- [ ] Fotos das oficinas de culinária e artesanato
- [ ] Vídeo real do espaço do biodigestor
- [ ] Revisão jurídica da política de privacidade
- [ ] Testar o envio do formulário e o upload de fotos com o banco real
