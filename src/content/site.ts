/**
 * CONTEÚDO DA PÁGINA — é aqui que a equipe troca datas, escolas, fotos e números.
 * Textos conforme o briefing de 30/12/2026. Número sem registro fica `null` e aparece "Em breve".
 */

export const NAV_M1 = [
  { href: "#boas-vindas", label: "Boas-vindas" },
  { href: "#enxoval", label: "Enxoval" },
  { href: "#o-que-fizemos", label: "O que já fizemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#datas", label: "Datas" },
  { href: "#oficinas", label: "Oficinas" },
  { href: "#participe", label: "Participe" },
];
export const NAV_M2 = [
  { href: "#resultados", label: "Resultados" },
  { href: "#escolas", label: "Escolas" },
  { href: "#linha-do-tempo", label: "Linha do tempo" },
  { href: "#momentos", label: "Melhores momentos" },
  { href: "#voluntariado", label: "Voluntariado" },
  { href: "#relatorio", label: "Relatório" },
];

export const GENERAL_LP = "https://escolas-do-futuro-amazonia-b.vercel.app/";

/** Coloque o arquivo em /public/brand e informe o caminho, ex.: "/brand/siemens.svg". */
export const SIEMENS_LOGO: string | null = "/brand/siemens.svg";

/** Nome do voluntariado, depois de aprovado pela equipe. Vira o título da seção. */
export const VOLUNTEER_NAME: string | null = null;

/* ---------------- Enxoval ---------------- */
export type KitArt = "camisa" | "backdrop" | "telas" | "instagram" | "outras";
export interface KitPiece { id: KitArt; title: string; text: string; /** artes prontas em /public, ex.: ["/media/enxoval/camisa.webp"]; a primeira é a capa do card */ images: string[] }
export const KIT: KitPiece[] = [
  { id: "camisa", title: "Camisa", text: "Vestida pelas equipes e voluntários nas escolas.", images: ["/media/enxoval/camisa.webp"] },
  { id: "backdrop", title: "Backdrops", text: "O fundo das fotos e da mesa de lançamento.", images: ["/media/enxoval/backdrop.webp"] },
  { id: "telas", title: "Telas do biodigestor", text: "Cercam o espaço e explicam o ciclo do resíduo.", images: ["/media/telas/tela-1.webp", "/media/telas/tela-2.webp", "/media/telas/tela-3.webp"] },
  { id: "instagram", title: "Espaço instagramável", text: "Um cenário para estudantes registrarem o momento.", images: ["/media/enxoval/instagram.webp"] },
  { id: "outras", title: "Demais peças", text: "Entram aqui conforme ficarem prontas.", images: ["/media/enxoval/outras.webp"] },
];

/* ---------------- O que já fizemos (números do briefing da LP geral) ---------------- */
export const DONE = [
  { value: 9, label: "biodigestores instalados em 2026" },
  { value: 2326, label: "participações em oficinas em 2026" },
  { value: 55, label: "pessoas capacitadas para a operação" },
];
export const PHOTO_CAPTION = "Registro do Escolas do Futuro em 2026";
/** Fotos sem marca de outra patrocinadora em destaque. */
export const BEST_PHOTOS = [
  { src: "03", alt: "Resíduo orgânico sendo colocado no funil do biodigestor" },
  { src: "09", alt: "Equipe de instalação ao lado do biodigestor montado diante de um mural colorido" },
  { src: "20", alt: "Pátio de escola cheio de estudantes durante atividade do projeto" },
  { src: "24", alt: "Painel do jogo dos Objetivos de Desenvolvimento Sustentável" },
  { src: "06", alt: "Garrafas de biofertilizante sobre uma mesa" },
  { src: "13", alt: "Técnico montando as conexões do biodigestor" },
  { src: "05", alt: "Funil de alimentação do biodigestor em primeiro plano" },
  { src: "16", alt: "Equipe erguendo a estrutura do espaço do biodigestor" },
  { src: "08", alt: "Torneira do reservatório de biofertilizante" },
  { src: "10", alt: "Biodigestor inflado visto de frente" },
];

/* ---------------- Como funciona ---------------- */
export const STEPS = [
  { title: "Escolha e aprovação das escolas", text: "As seis escolas são definidas junto com a Siemens." },
  { title: "Instalação", text: "Dois dias de montagem em cada escola." },
  { title: "Ativação", text: "Pelo menos 30 dias sem receber alimentos." },
  { title: "Lançamento", text: "A escola apresenta o biodigestor aos estudantes." },
  { title: "Alimentação gradual", text: "O biodigestor começa a receber o resíduo da merenda, aos poucos." },
  { title: "Acompanhamento", text: "Resultados registrados mês a mês." },
];

/* ---------------- Datas propostas (ISO) ---------------- */
export const DATES = [
  { school: "Escola 01", install: ["2027-06-24", "2027-06-25"], launch: "2027-07-29" },
  { school: "Escola 02", install: ["2027-07-29", "2027-07-30"], launch: "2027-08-24" },
  { school: "Escola 03", install: ["2027-08-05", "2027-08-06"], launch: "2027-08-31" },
  { school: "Escola 04", install: ["2027-08-12", "2027-08-13"], launch: "2027-09-09" },
  { school: "Escola 05", install: ["2027-08-26", "2027-08-27"], launch: "2027-09-22" },
  { school: "Escola 06", install: ["2027-09-09", "2027-09-10"], launch: "2027-10-06" },
];

/* ---------------- Oficinas ---------------- */
export const WORKSHOPS = [
  { id: "culinaria", title: "Culinária regenerativa", text: "Aproveitar o alimento por inteiro antes de pensar em descarte." },
  { id: "artesanato", title: "Artesanato circular e logística reversa", text: "Dar outro uso ao material e devolver o que pode voltar à indústria." },
  { id: "compostagem", title: "Compostagem e bioeconomia", text: "O que sobra alimenta o solo e gera valor no território." },
  { id: "ods", title: "Jogo dos ODS", text: "Os Objetivos de Desenvolvimento Sustentável em forma de desafio." },
] as const;
export const FOOD_PATH = ["Produtor", "Barco", "Feira", "Cozinha da escola", "Casa"];
export const EDUCATOR_QUOTE = "Uma das empresas que trabalham nisso é a Siemens. Ela desenvolve tecnologias de automação e monitoramento usadas na indústria de alimentos, que ajudam a medir, controlar e avisar quando algo sai do ponto. Assim, a comida tem mais chance de chegar inteira até a gente.";

/* ---------------- Momento 2 ---------------- */
export const M2_GOAL = 6;
export type Stage = "Em instalação" | "Aguardando produção de gás" | "Teste de chama realizado" | "Em operação";
export interface School {
  id: string; name: string; city: string; stage: Stage; photo: string | null;
  /** id da escola na plataforma de acompanhamento (BioTracker), para puxar os números aprovados */
  trackerId: string | null;
  installedAt: string | null; launchedAt: string | null; flameAt: string | null;
  workshops: number | null; trained: number | null; volunteers: number | null;
}
/** Preencher depois da reunião com a marca (nomes e municípios). */
export const SCHOOLS: School[] = [];
/** Fotos/vídeos aprovados e com autorização de imagem conferida. */
export const MOMENTS: { src: string; alt: string; schoolId: string; quote?: string; video?: string }[] = [];
export const UPDATED_AT: string | null = null; // data da última conferência manual, "AAAA-MM-DD"

/* ---------------- Redes sociais (entram no rodapé) ---------------- */
export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/amazoniab7/" },
];
