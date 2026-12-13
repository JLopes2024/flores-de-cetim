// ========================================
// CONFIGURAÇÕES DO CATÁLOGO
// ========================================

// Altere para false quando os preços
// forem confirmados pelo ateliê.

export const simulacao = true;

// Valores armazenados em centavos.

export const cartao = 500;

export const tamanhos = [6, 12, 18, 24] as const;

// ========================================
// CORES DISPONÍVEIS
// ========================================

export const cores = {
  "Azul-royal": "#163EA3",
  Branco: "#FFFDFA",
  Bordô: "#761838",
  Rosa: "#DD1769",
  Turquesa: "#008990",
  Dourado: "#C99852",
  Verde: "#386145",
};

// ========================================
// EMBALAGENS
// ========================================

export const embalagens = [
  "Preta",
  "Branca",
  "Kraft",
];

// ========================================
// FORMATAÇÃO DE MOEDA
// ========================================

export const moeda = (valor: number) =>
  (valor / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

// ========================================
// PRODUTOS
// ========================================

export const buques = [
  {
    nome: "Safira",

    colecao: "Oceano",

    imagem: "/imagens/azul-e-branco.png",

    alt: "Rosas azul-royal de cetim com flores brancas e folhagens.",

    principal: "Azul-royal",

    secundaria: "Branco",

    precos: {
      6: 6990,
      12: 11990,
      18: 16990,
      24: 21990,
    },
  },

  {
    nome: "Rubi",

    colecao: "Amour",

    imagem: "/imagens/bordo-com-folhagens.png",

    alt: "Rosas bordô de cetim com folhagens verdes em papel vinho.",

    principal: "Bordô",

    secundaria: "Verde",

    precos: {
      6: 5490,
      12: 8990,
      18: 12990,
      24: 16990,
    },
  },

  {
    nome: "Aurora",

    colecao: "Primavera",

    imagem: "/imagens/rosa-e-turquesa.png",

    alt: "Rosas de cetim rosa e turquesa em embalagem preta.",

    principal: "Rosa",

    secundaria: "Turquesa",

    precos: {
      6: 6490,
      12: 10990,
      18: 14990,
      24: 19990,
    },
  },
] as const;

// ========================================
// SENTIMENTOS E DEDICATÓRIAS
// ========================================

export const sentimentos = [
  {
    nome: "Amor",

    buque: "Rubi",

    frase: "Meu lugar preferido é ao seu lado.",
  },

  {
    nome: "Gratidão",

    buque: "Safira",

    frase: "Guardo com carinho tudo o que você fez por mim.",
  },

  {
    nome: "Admiração",

    buque: "Safira",

    frase: "Você me inspira todos os dias.",
  },

  {
    nome: "Carinho",

    buque: "Rubi",

    frase: "Um abraço meu para quando bater saudade.",
  },

  {
    nome: "Amizade",

    buque: "Aurora",

    frase: "Com você, até os dias comuns viram história.",
  },
] as const;