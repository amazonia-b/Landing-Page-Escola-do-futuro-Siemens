/**
 * Páginas do painel. Para incluir uma nova: crie a pasta em ./<nome>, exporte um AdminPage
 * e acrescente aqui. O menu, o acesso e a navegação passam a funcionar sozinhos.
 */
import { siemens } from "./siemens";
import type { AdminPage } from "./types";

export const PAGES: AdminPage[] = [siemens];
