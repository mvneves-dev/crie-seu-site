import type { Briefing, Conteudo, Item, NovoSite } from "./tipos";

export const PALETAS = [
  { id: "azul", nome: "Azul confiança", cor: "#2563eb", escuro: "#0f172a" },
  { id: "verde", nome: "Verde natural", cor: "#16a34a", escuro: "#052e16" },
  { id: "rosa", nome: "Rosa elegante", cor: "#db2777", escuro: "#3b0a24" },
  { id: "laranja", nome: "Laranja energia", cor: "#ea580c", escuro: "#2a1205" },
  { id: "roxo", nome: "Roxo premium", cor: "#7c3aed", escuro: "#1e1038" },
  { id: "preto", nome: "Preto e dourado", cor: "#ca8a04", escuro: "#111111" },
];

export const paleta = (id: string) => PALETAS.find((p) => p.id === id) ?? PALETAS[0];

type Nicho = { nome: string; acao: string; ganho: string; bens: Item[]; faq: { p: string; r: string }[] };

export const NICHOS: Record<string, Nicho> = {
  salao: {
    nome: "Salão de beleza",
    acao: "Agendar meu horário",
    ganho: "Saia daqui se sentindo ainda mais bonita",
    bens: [
      { titulo: "Atendimento com hora marcada", texto: "Você chega e é atendida, sem ficar esperando." },
      { titulo: "Cuidado em cada detalhe", texto: "Cada serviço é feito pensando no seu estilo." },
      { titulo: "Ambiente acolhedor", texto: "Um espaço para relaxar enquanto cuidamos de você." },
    ],
    faq: [{ p: "Preciso agendar?", r: "Sim, o agendamento garante seu horário. Chame no WhatsApp." }],
  },
  restaurante: {
    nome: "Restaurante e lanchonete",
    acao: "Fazer meu pedido",
    ganho: "Comida feita com capricho, do jeito que você gosta",
    bens: [
      { titulo: "Sabor de verdade", texto: "Ingredientes bem escolhidos e preparo cuidadoso." },
      { titulo: "Pedido fácil", texto: "Você pede pelo WhatsApp em poucos minutos." },
      { titulo: "Para o dia a dia e para ocasiões", texto: "Do almoço rápido ao encontro com a família." },
    ],
    faq: [{ p: "Como faço meu pedido?", r: "Chame no WhatsApp e diga o que deseja." }],
  },
  advogado: {
    nome: "Advocacia e consultoria",
    acao: "Falar com um especialista",
    ganho: "Orientação clara para resolver seu caso com segurança",
    bens: [
      { titulo: "Conversa sem complicação", texto: "Explicamos tudo em linguagem simples." },
      { titulo: "Atendimento individual", texto: "Seu caso é analisado com atenção." },
      { titulo: "Sigilo e ética", texto: "Suas informações são tratadas com responsabilidade." },
    ],
    faq: [{ p: "Como é o primeiro contato?", r: "Você chama no WhatsApp, conta o caso e orientamos os próximos passos." }],
  },
  clinica: {
    nome: "Clínica e saúde",
    acao: "Marcar consulta",
    ganho: "Cuidado com a sua saúde, com atenção de verdade",
    bens: [
      { titulo: "Atendimento humano", texto: "Escutamos você com calma e sem pressa." },
      { titulo: "Profissionais dedicados", texto: "Equipe focada no seu bem-estar." },
      { titulo: "Agendamento simples", texto: "Marque pelo WhatsApp, sem burocracia." },
    ],
    faq: [{ p: "Como marco uma consulta?", r: "Chame no WhatsApp e combinamos o melhor horário." }],
  },
  personal: {
    nome: "Personal e academia",
    acao: "Começar agora",
    ganho: "Treine com acompanhamento e veja a mudança acontecer",
    bens: [
      { titulo: "Treino feito para você", texto: "Ajustado ao seu objetivo e à sua rotina." },
      { titulo: "Acompanhamento próximo", texto: "Alguém de olho na sua evolução." },
      { titulo: "Motivação no caminho", texto: "Apoio para você não desistir no meio." },
    ],
    faq: [{ p: "Serve para iniciantes?", r: "Sim. Adaptamos o treino ao seu ponto de partida." }],
  },
  loja: {
    nome: "Loja e comércio",
    acao: "Chamar no WhatsApp",
    ganho: "Tudo o que você procura, com atendimento de quem conhece",
    bens: [
      { titulo: "Produtos selecionados", texto: "Escolhidos com cuidado para você." },
      { titulo: "Atendimento próximo", texto: "Tire dúvidas direto pelo WhatsApp." },
      { titulo: "Compra sem dor de cabeça", texto: "Você escolhe, combinamos e pronto." },
    ],
    faq: [{ p: "Como compro?", r: "Chame no WhatsApp, escolha o produto e combinamos a entrega ou retirada." }],
  },
  outro: {
    nome: "Outro tipo de serviço",
    acao: "Pedir orçamento",
    ganho: "O serviço que você precisa, feito com qualidade",
    bens: [
      { titulo: "Trabalho bem feito", texto: "Cuidado do início ao fim." },
      { titulo: "Atendimento rápido", texto: "Você fala com a gente e recebe retorno." },
      { titulo: "Combinado é combinado", texto: "Clareza sobre o que será feito." },
    ],
    faq: [{ p: "Como peço um orçamento?", r: "Chame no WhatsApp e conte o que você precisa." }],
  },
};

export function gerar(b: Briefing): Conteudo {
  const n = NICHOS[b.nicho] ?? NICHOS.outro;
  const nome = b.nome_negocio || "nossa empresa";
  const cidade = b.cidade || "sua região";
  const titulo =
    b.tom === "amigavel"
      ? `${nome}: ${n.ganho}`
      : b.tom === "profissional"
        ? `${n.nome} em ${cidade} com atendimento de confiança`
        : `${n.ganho}. Fale com a gente agora.`;
  const publico = b.publico ? `Atendemos ${b.publico} em ${cidade}.` : `Atendemos em ${cidade}.`;
  const subtitulo = b.diferencial ? `${b.diferencial}. ${publico}` : publico;
  return {
    titulo,
    subtitulo,
    botao: n.acao,
    sobre: `A ${nome} existe para ajudar quem busca ${n.nome.toLowerCase()} com qualidade. ${b.diferencial ? b.diferencial + ". " : ""}Nosso foco é um atendimento próximo, claro e sem enrolação.`,
    beneficios: n.bens,
    passos: [
      { titulo: "Chame no WhatsApp", texto: "Conte o que você precisa em poucas palavras." },
      { titulo: "Receba a orientação", texto: "Explicamos como funciona, sem enrolação." },
      { titulo: "Feche e aproveite", texto: "Combinamos os detalhes e você resolve de vez." },
    ],
    depoimentos: [
      { nome: "Nome do cliente", texto: "[Exemplo] Troque por um depoimento real de um cliente seu." },
      { nome: "Nome do cliente", texto: "[Exemplo] Apague esta frase e escreva o que o cliente disse." },
    ],
    faq: [...n.faq, { p: `Onde fica a ${nome}?`, r: `Atendemos em ${cidade}. Chame no WhatsApp para combinar.` }],
    chamadaFinal: b.oferta ? `${b.oferta}. Chame agora no WhatsApp.` : "Pronto para começar? Chame agora no WhatsApp.",
  };
}

export function criarExemplo(): NovoSite {
  const b: Briefing = {
    nome_negocio: "Studio Bela Vida",
    nicho: "salao",
    cidade: "Campinas",
    whatsapp: "(19) 99999-0000",
    publico: "mulheres que querem cuidar do visual sem correria",
    diferencial: "Horário marcado e atendimento sem fila",
    oferta: "Primeira escova com 20% de desconto",
    tom: "amigavel",
    cor: "rosa",
  };
  return { ...b, conteudo: gerar(b), exemplo: true };
}
