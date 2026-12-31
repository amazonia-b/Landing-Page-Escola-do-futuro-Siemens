import { RecordList, type Row } from "../../RecordList";
import type { AdminPage } from "../types";
import { Overview } from "./Overview";
import { Photos } from "./Photos";
import { Leads } from "./Leads";

const STAGES = ["Em instalação", "Aguardando produção de gás", "Teste de chama realizado", "Em operação"];

const shortActivation = (r: Row) => {
  const days = (Date.parse(String(r.launch)) - Date.parse(String(r.install_end))) / 86_400_000;
  return days < 30 ? `Só ${days} dias entre a instalação e o lançamento (a ativação pede 30).` : null;
};

export const siemens: AdminPage = {
  id: "escolas-siemens",
  name: "Escolas do Futuro",
  edition: "Edição Siemens 2027",
  path: "/",
  accessRpc: "sie_is_admin",
  sections: [
    { id: "visao-geral", label: "Visão geral", render: ({ db, say }) => <Overview db={db} say={say} /> },
    {
      id: "datas", label: "Datas",
      render: ({ db, say }) => (
        <RecordList db={db} say={say} table="sie_dates" order="sort" title="school" warn={shortActivation}
                fields={[{ key: "school", label: "Escola" }, { key: "install_start", label: "Instalação: 1º dia", type: "date" }, { key: "install_end", label: "Instalação: 2º dia", type: "date" }, { key: "launch", label: "Lançamento", type: "date" }, { key: "sort", label: "Ordem", type: "number" }]} />
      ),
    },
    {
      id: "escolas", label: "Escolas",
      render: ({ db, say, trackerSchools }) => (
        <RecordList db={db} say={say} table="sie_schools" order="sort" title="name" defaults={{ stage: STAGES[0], city: "", sort: 0 }}
                fields={[
                  { key: "name", label: "Nome" }, { key: "city", label: "Município" },
                  { key: "stage", label: "Etapa atual", type: "select", options: STAGES.map((s) => ({ value: s, label: s })) },
                  { key: "tracker_id", label: "Escola na plataforma de acompanhamento", type: "select", options: [{ value: "", label: "Ainda não ligada" }, ...trackerSchools.map((s) => ({ value: s.id, label: s.name }))] },
                  { key: "installed_at", label: "Instalada em", type: "date" }, { key: "launched_at", label: "Lançada em", type: "date" }, { key: "flame_at", label: "Teste de chama", type: "date" },
                  { key: "workshops", label: "Participações em oficinas", type: "number" }, { key: "trained", label: "Pessoas capacitadas", type: "number" }, { key: "volunteers", label: "Voluntários da Siemens", type: "number" },
                  { key: "sort", label: "Ordem", type: "number" },
                ]} />
      ),
    },
    { id: "fotos", label: "Fotos", render: ({ db, say }) => <Photos db={db} say={say} /> },
    { id: "respostas", label: "Respostas", render: ({ db, say }) => <Leads db={db} say={say} /> },
  ],
};
