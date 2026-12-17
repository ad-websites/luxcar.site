/* =====================================================================
   LUXCAR — ARQUIVO DE CONFIGURAÇÃO
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar para trocar:
   WhatsApp, endereço, horários, serviços, fotos e depoimentos.

   • Campos vazios ("") ficam ocultos automaticamente no site.
   • Em "antesDepois", deixe  exemplo: true  enquanto usar fotos
     ilustrativas (exibe uma única linha "Imagens ilustrativas."
     abaixo da seção). Ao colocar fotos reais, mude para  exemplo: false .
   ===================================================================== */

window.LUXCAR_CONFIG = {
  empresa: {
    nome: "LUXCAR",
    slogan: "Tapeçaria do Futuro",
    frase: "Transformando o interior do seu carro em luxo e conforto!",
    // Domínio final do site (usado no SEO)
    url: "https://ad-websites.github.io/luxcar.site/",
  },

  contato: {
    // WhatsApp: só números, com DDI 55 + DDD + número.
    // Número de teste — trocar pelo número oficial quando desejar.
    whatsapp: "5545920014211",
    // Como o telefone aparece escrito no site:
    telefoneExibicao: "(45) 92001-4211",
    instagram: "luxcar277", // só o usuário, sem @
    email: "",
  },

  endereco: {
    rua: "Rua Castro Alves, 1100",
    bairro: "Belo Horizonte",
    cidade: "Medianeira",
    estado: "PR",
    cep: "",
    // Link "Como chegar" (opcional: se ficar vazio, é gerado automaticamente pelo endereço)
    linkMapa: "",
  },

  // Horário de funcionamento. Exemplo:
  // [{ dias: "Segunda a sexta", horas: "08h às 18h" }, { dias: "Sábado", horas: "08h às 12h" }]
  // Enquanto estiver vazio, o site orienta consultar pelo WhatsApp.
  horarios: [],

  // Foto grande do fundo da abertura
  fotoAbertura: { src: "assets/img/hero.jpg" },

  // Selos em destaque na abertura (hero)
  selosHero: [
    { icone: "experience", texto: "28 anos de experiência em tapeçaria automotiva" },
    { icone: "certified", texto: "Customização profissional Colortec" },
    { icone: "material", texto: "Materiais Cipatex" },
  ],

  sobre: {
    blocos: [
      {
        titulo: "Nossa história",
        texto:
          "A LUXCAR nasceu em 2025, apoiada em uma experiência construída ao longo de 28 anos na montagem de tapeçaria automotiva. Para dar o próximo passo, investimos em formação profissional em customização de tapeçaria na Colortec, uma das referências do setor. É essa união de prática e especialização que diferencia o nosso trabalho.",
      },
      {
        titulo: "Materiais e cuidado",
        texto:
          "Trabalhamos com materiais Cipatex, incluindo produtos fornecidos somente a profissionais certificados. Cada projeto recebe atenção em todos os detalhes, do corte ao acabamento, para renovar o interior do seu veículo com conforto, beleza e um visual de alto padrão.",
      },
    ],
    // Destaques numéricos opcionais (ex.: { valor: "28", rotulo: "anos de experiência" }).
    destaques: [],
    foto: { src: "assets/img/oficina.jpg", alt: "Interior de oficina de tapeçaria automotiva" },
  },

  servicos: [
    {
      id: "restauracao-couro",
      titulo: "Restauração de banco de couro",
      descricao: "Recuperamos rachaduras, desgastes e rasgos, devolvendo maciez, cor e acabamento ao couro original.",
      icone: "seat",
      foto: { src: "assets/img/servico-restauracao.jpg", alt: "Restauração de banco de couro automotivo" },
    },
    {
      id: "pintura-couro",
      titulo: "Pintura de banco de couro",
      descricao: "Repintura com tintas próprias para couro automotivo, uniformizando a cor e renovando o visual.",
      icone: "spray",
      foto: { src: "assets/img/servico-pintura.jpg", alt: "Pintura de banco de couro com pistola" },
    },
    {
      id: "restauracao-paineis",
      titulo: "Restauração de painéis",
      descricao: "Revestimento e recuperação de painéis, consoles e laterais de porta com acabamento refinado.",
      icone: "dash",
      foto: { src: "assets/img/servico-painel.jpg", alt: "Painel automotivo revestido em couro" },
    },
    {
      id: "piso-vinilico",
      titulo: "Revestimento em piso vinílico do assoalho",
      descricao: "Assoalho revestido com piso vinílico resistente, fácil de limpar e com visual impecável.",
      icone: "floor",
      foto: { src: "assets/img/servico-piso.jpg", alt: "Assoalho de carro com piso vinílico" },
    },
    {
      id: "tapecaria-geral",
      titulo: "Tapeçaria em geral",
      descricao: "Substituição de tecido por couro e serviços completos de tapeçaria para o interior do seu veículo.",
      icone: "needle",
      foto: { src: "assets/img/servico-tapecaria.jpg", alt: "Couro e ferramentas de tapeceiro" },
    },
  ],

  // Pares de antes/depois (pode adicionar quantos quiser)
  // Mude exemplo para false quando usar fotos reais de serviços da LUXCAR.
  antesDepois: [
    {
      titulo: "Banco de couro",
      antes: { src: "assets/img/antes.jpg", alt: "Banco de couro desgastado, antes da restauração" },
      depois: { src: "assets/img/depois.jpg", alt: "Banco de couro restaurado, depois do serviço" },
      exemplo: true,
    },
  ],

  // Links do Google para as avaliações
  // Dica: você pode trocar pelos links diretos do seu Perfil da Empresa no Google (ex.: g.page/r/.../review)
  avaliacoesGoogle: {
    linkVer: "https://www.google.com/maps/search/?api=1&query=LUXCAR%20Tape%C3%A7aria%20do%20Futuro%2C%20Rua%20Castro%20Alves%2C%201100%2C%20Medianeira%20-%20PR",
    linkAvaliar: "https://www.google.com/maps/search/?api=1&query=LUXCAR%20Tape%C3%A7aria%20do%20Futuro%2C%20Rua%20Castro%20Alves%2C%201100%2C%20Medianeira%20-%20PR",
  },

  // Depoimentos REAIS de clientes.
  // Para adicionar novas avaliações depois, basta copiar um bloco abaixo:
  // { nome: "Nome do cliente", estrelas: 5, texto: "Texto exato da avaliação", link: "" }
  depoimentos: [
    {
      nome: "Iumo",
      estrelas: 5,
      texto: "Serviço diferenciado Dá para perceber que trabalham com dedicação e conhecimento. A tapeçaria ficou top, com acabamento impecável.",
    },
    {
      nome: "Anthony Pereira",
      estrelas: 5,
      texto: "otimo serviço atendimento exelente",
    },
  ],

  // Ano mínimo aceito no formulário
  anoMinimoVeiculo: 1950,
};
