export type Item = { titulo: string; texto: string };

export type Conteudo = {
  titulo: string;
  subtitulo: string;
  botao: string;
  sobre: string;
  beneficios: Item[];
  passos: Item[];
  depoimentos: { nome: string; texto: string }[];
  faq: { p: string; r: string }[];
  chamadaFinal: string;
};

export type Tom = "amigavel" | "profissional" | "direto";

export type Briefing = {
  nome_negocio: string;
  nicho: string;
  cidade: string;
  whatsapp: string;
  publico: string;
  diferencial: string;
  oferta: string;
  tom: Tom;
  cor: string;
};

export type NovoSite = Briefing & { conteudo: Conteudo; exemplo?: boolean };

export type Base = {
  id: string;
  criado_em: string;
  atualizado_em: string;
};

export type Site = NovoSite & Base;
