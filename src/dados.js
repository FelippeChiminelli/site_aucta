// Textos e listas do site. Para mudar conteúdo, normalmente basta editar aqui.

export const WHATSAPP_NUMERO = "5547999182215";
export const WHATSAPP_EXIBICAO = "(47) 99918-2215";
export const INSTAGRAM_URL = "https://www.instagram.com/aucta_/";

const mensagem = "Oi! Quero ver uma demonstração do Aucta CRM para a minha loja.";
export const WHATSAPP_DEMO = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
export const WHATSAPP_SIMPLES = `https://wa.me/${WHATSAPP_NUMERO}`;

export const linksMenu = [
  { href: "#clientes", texto: "Clientes" },
  { href: "#para-quem", texto: "Para quem é" },
  { href: "#recursos", texto: "O que faz" },
  { href: "#fi", texto: "F&I" },
  { href: "#agente-ia", texto: "Agente de IA" },
  { href: "#como-funciona", texto: "Como funciona" },
  { href: "#contato", texto: "Contato" },
];

// Lojas clientes (dos posts @aucta_ "Quem vende mais já usa o Aucta CRM")
export const lojas = [
  "Cayman Multimarcas", "Compra Certa", "Felippi Automóveis", "Birauto", "Flabicar",
  "Kairós Automóveis", "Ajorveu", "União Veículos", "Cris Multimarcas", "Stop Carros",
  "JGL Automóveis", "Mellos Automóveis", "Fastcarville", "LA Autos", "A3 Multimarcas",
  "Automadrid", "Ricardo Automóveis", "DX Cars", "Carville", "Confiança Seminovos",
  "Active Motors", "Léo Car", "Carro na Mão", "Montoya",
];

export const destaquesHero = [
  { valor: "24h", texto: "atendimento no WhatsApp" },
  { valor: "8h", texto: "relatório da loja todo dia" },
  { valor: "0", texto: "lead esquecido no celular" },
];

// Painel do topo do site (exemplo ilustrativo, números fictícios)
export const painelExemplo = {
  mes: "Dezembro",
  kpis: [
    { rotulo: "Leads no mês", valor: "128", variacao: "+18%" },
    { rotulo: "Resposta média", valor: "2 min", variacao: "24h por dia" },
    { rotulo: "Conversão", valor: "24%", variacao: "+5 pts" },
  ],
  meta: 40,
  vendedores: [
    { nome: "Carlos", vendas: 12 },
    { nome: "Ana", vendas: 10 },
    { nome: "Diego", vendas: 9 },
  ],
  alerta: "6 leads sem resposta há mais de 24h",
  aviso: { titulo: "IA atendeu um lead às 23:12", texto: "Test-drive marcado com o Carlos" },
};

export const perfis = [
  {
    icone: "i-loja",
    titulo: "Dono da loja",
    dor: "Não sabe quantos clientes chegaram ontem, nem qual anúncio trouxe venda.",
    ganho: "Recebe a loja inteira numa mensagem, todo dia às 8h.",
  },
  {
    icone: "i-chart",
    titulo: "Gerente",
    dor: "Gasta o dia cobrando vendedor e apartando briga por cliente.",
    ganho: "Rodízio automático e o tempo de resposta de cada vendedor.",
  },
  {
    icone: "i-users",
    titulo: "Vendedor",
    dor: "Perde cliente entre caderno, planilha e mil conversas no celular.",
    ganho: "Recebe o cliente já qualificado e acompanha tudo no Kanban.",
  },
];

export const habilidadesIA = [
  "Responde na hora, de dia e de madrugada",
  "Entende áudio e manda as fotos do carro",
  "Pergunta entrada, troca e prazo antes do repasse",
  "Chama de volta o cliente que sumiu",
];

export const passos = [
  { titulo: "Conversa no WhatsApp", texto: "Você chama a gente e mostramos o sistema funcionando com o jeito da sua loja." },
  { titulo: "A gente configura", texto: "Conectamos seus WhatsApps, portais e estoque, e ensinamos a IA sobre a sua loja." },
  { titulo: "Seu time vende mais", texto: "Nenhum cliente sem resposta, leads divididos certinho e os números na sua mão." },
];

export const numeros = [
  { valor: "199 mil", texto: "leads gerenciados" },
  { valor: "278 mil", texto: "mensagens de WhatsApp no CRM" },
  { valor: "121 mil", texto: "leads distribuídos automaticamente" },
  { valor: "43 mil", texto: "conversas acompanhadas pela IA" },
];

export const beneficiosDemo = [
  "Veja a IA atendendo um cliente de verdade",
  "Entenda o rodízio e o relatório das 8h",
  "Tire suas dúvidas com quem entende de loja",
];

// Módulo F&I: bancos e financeiras disponíveis na simulação dentro do CRM
export const bancos = [
  "BBC", "Bradesco", "BV", "C6 Bank", "Carbank", "Creditas",
  "Daycoval", "Itaú", "Omni", "Pan", "Safra", "Santander",
];

export const beneficiosFI = [
  { destaque: "12 bancos e financeiras", texto: "numa tela só." },
  { destaque: "Sem trocar de sistema:", texto: "a simulação fica no CRM, junto do cliente." },
  { destaque: "Condição na hora:", texto: "o vendedor responde ainda na conversa." },
];

// Seção "Seu agente de IA + Aucta" (exemplo ilustrativo, números fictícios)
export const agenteIA = {
  comparacao: [
    {
      quem: "Fala com o seu cliente",
      icone: "i-wpp",
      titulo: "IA de atendimento",
      texto: "Responde no WhatsApp a qualquer hora, qualifica o lead e passa para o vendedor certo.",
    },
    {
      quem: "Fala com você",
      icone: "i-bot",
      titulo: "Seu agente de IA + Aucta",
      texto: "Lê os dados do CRM e ajuda a analisar o comercial: onde a loja está perdendo venda e o que fazer agora.",
      destaque: true,
    },
  ],
  perguntas: [
    "Qual vendedor converte mais lead do Instagram?",
    "Quais clientes pediram financiamento e sumiram?",
    "Compare as vendas deste mês com o mês passado",
    "Monte a pauta da reunião de segunda com o time",
  ],
  exemplo: {
    pergunta: "Por que vendemos menos esta semana?",
    fontes: ["leads", "funil", "vendedores", "F&I"],
    resposta: "Chegaram 41 leads (12% a mais), mas a conversão caiu de 24% para 15%. Encontrei três motivos:",
    achados: [
      "9 leads do fim de semana ficaram sem resposta",
      "6 deles estão com o Diego",
      "4 clientes pediram financiamento e não receberam simulação",
    ],
    sugestao: "redistribuir os 9 leads hoje e mandar as 4 simulações ainda pela manhã.",
  },
};
