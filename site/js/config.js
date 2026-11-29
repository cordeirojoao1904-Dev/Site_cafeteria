/* =====================================================================
   VERDE VIVO CAFÉ · ARQUIVO DE CONFIGURAÇÃO
   Este é o arquivo principal para editar o site.
   Textos, preços, horários, contatos, redes sociais e fotos ficam aqui.

   REGRAS (leia antes de editar):
   1. Altere só o que está entre aspas "assim".
   2. Não apague as aspas, as vírgulas no fim das linhas, nem as chaves { } e colchetes [ ].
   3. Para usar aspas dentro de um texto, escreva \" (barra + aspas).
   4. Tudo que estiver entre [colchetes] dentro de um texto é um aviso de
      "pendente" e aparece destacado em amarelo. Ao trocar pelo texto real,
      o aviso desaparece sozinho.
   5. Linhas que começam com // são só comentários (explicações).
   ===================================================================== */

const CONFIG = {

  /* ---------- 1. DADOS DO RESTAURANTE E CONTATO ---------- */
  restaurante: {
    nome: "Verde Vivo Café",
    descricaoGoogle: "Verde Vivo Café: café da manhã e almoço na BR-232, Km 24, Moreno-PE."
  },

  contato: {
    telefoneExibido: "(81) 99219-7598",   // como aparece escrito no site
    telefoneNumero: "5581992197598",      // só números: 55 + DDD + número (usado no link de ligar)
    whatsappNumero: "5581992197598",      // só números: 55 + DDD + número (usado no botão verde)
    mensagemWhatsapp: "Olá! Vim pelo site do Verde Vivo Café.", // mensagem que já vem escrita
    enderecoLinha1: "BR-232, Km 24",
    enderecoLinha2: "Moreno, Pernambuco",
    buscaNoMapa: "Verde Vivo Café, BR-232 Km 24, Moreno, PE", // o que o botão do Google Maps procura
    mapaIncorporado: ""   // [PENDENTE] cole aqui o link do mapa (veja o guia, tarefa 5). Vazio = mostra o cartão simples.
  },

  /* ---------- 2. REDES SOCIAIS ----------
     Deixe "" (vazio) para esconder uma rede. Preencha com o link completo para mostrar no rodapé. */
  redes: {
    instagram: { usuario: "@verdevivocafe", url: "https://instagram.com/verdevivocafe" },
    facebook:  { url: "" },
    tiktok:    { url: "" },
    youtube:   { url: "" }
  },

  /* ---------- 3. TEXTOS DAS SEÇÕES ---------- */
  textos: {
    hero: {                                   // primeira tela do site
      tituloInicio: "Verde Vivo",
      tituloDestaque: "Café",                 // aparece em itálico e cor clara
      subtitulo: "Café da manhã e almoço à beira da BR-232, em Moreno-PE.",
      botaoCardapio: "Ver cardápio",
      botaoLocalizacao: "Como chegar",
      avisoFoto: "[FOTO PRINCIPAL: prato ou ambiente do restaurante, em alta resolução]" // só aparece se não houver foto
    },
    sobre: {
      titulo: "Um lugar para parar, respirar e comer bem",
      subtitulo: "O Verde Vivo Café fica na BR-232, Km 24, em Moreno, Pernambuco, e recebe quem está de passagem ou vem de propósito.",
      texto: "Um ambiente acolhedor, pensado para proporcionar bons momentos ao redor da mesa. No Verde Vivo Café, você encontra opções para começar bem o dia e aproveitar uma boa refeição, com praticidade e sabor."
    },
    experiencia: {
      titulo: "A experiência",
      subtitulo: "No Verde Vivo, cada detalhe é pensado para proporcionar momentos especiais. Um ambiente acolhedor, sabores que surpreendem e uma conexão especial com a natureza. Seja para um almoço tranquilo, um encontro com amigos ou um momento em família, aqui você encontra o lugar ideal para aproveitar.",
      itens: [                                // três blocos. Pode trocar os títulos e textos.
        { titulo: "Ambiente",    texto: "Um espaço agradável e acolhedor, ideal para fazer uma pausa e aproveitar bons momentos." },
        { titulo: "Cozinha",     texto: "Opções para diferentes momentos do dia, com alternativas para o café da manhã e o almoço." },
        { titulo: "Atendimento", texto: "Uma recepção atenciosa para tornar sua visita ainda mais agradável." }
      ]
    },
    galeria: {
      titulo: "Galeria",
      subtitulo: "Um pouco do que faz cada visita ao Verde Vivo Café ser especial. Conheça nosso ambiente, nossas refeições e os detalhes que fazem parte da experiência."
    },
    cardapio: {
      titulo: "Cardápio",
      subtitulo: "Do café da manhã ao almoço, descubra nossas opções e encontre algo especial para aproveitar seu momento no Verde Vivo Café.",
      aviso: "Preços e itens sujeitos a alteração. Confirme pelo WhatsApp."
    },
    localizacao: {
      titulo: "Como chegar",
      telefoneRotulo: "Telefone e WhatsApp:",
      botaoMapa: "Abrir no Google Maps"
    },
    instagram: {
      subtitulo: "Acompanhe o dia a dia do restaurante no Instagram.",
      botao: "Seguir no Instagram"
    }
  },

  /* ---------- 4. CAFÉ DA MANHÃ E ALMOÇO (descrição e horários) ----------
     Cada linha de horário é: ["dia", "horário"]. Pode adicionar ou apagar linhas. */
  refeicoes: {
    cafeDaManha: {
      titulo: "Café da manhã",
      descricao: "[PENDENTE] Descrição do que é servido no café da manhã.",
      horarios: [
        ["Segunda a sexta", "[A confirmar]"],
        ["Sábado",          "[A confirmar]"],
        ["Domingo",         "[A confirmar]"]
      ]
    },
    almoco: {
      titulo: "Almoço",
      descricao: "[PENDENTE] Descrição do almoço (formato, opções, modalidade).",
      horarios: [
        ["Segunda a sexta", "[A confirmar]"],
        ["Sábado",          "[A confirmar]"],
        ["Domingo",         "[A confirmar]"]
      ]
    }
  },

  /* ---------- 5. CARDÁPIO ----------
     Cada categoria vira uma aba. Cada categoria tem uma foto (foto + descricaoFoto; deixe "" para não mostrar).
     Cada item tem nome, descricao e preco.
     Para ADICIONAR um item: copie uma linha { nome: ..., preco: ... }, cole logo abaixo e edite.
     Para REMOVER: apague a linha inteira.
     O preço é um texto livre. Escreva como quiser, por exemplo "R$ 0,00". */
  cardapio: [
    {
      categoria: "Café da manhã",
      foto: "images/cardapio-cafe-da-manha.jpg",
      descricaoFoto: "Croissant servido em prato de cerâmica",
      itens: [
        { nome: "[Nome do item 1]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 2]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 3]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 4]", descricao: "[Descrição pendente]", preco: "R$ --,--" }
      ]
    },
    {
      categoria: "Almoço",
      foto: "images/cardapio-almoco.jpg",
      descricaoFoto: "Mão servindo comida no buffet quente",
      itens: [
        { nome: "[Nome do item 1]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 2]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 3]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 4]", descricao: "[Descrição pendente]", preco: "R$ --,--" }
      ]
    },
    {
      categoria: "Bebidas",
      foto: "images/cardapio-bebidas.jpg",
      descricaoFoto: "Xícara com bebida azul ao lado de um prato",
      itens: [
        { nome: "[Nome do item 1]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 2]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 3]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 4]", descricao: "[Descrição pendente]", preco: "R$ --,--" }
      ]
    },
    {
      categoria: "Sobremesas",
      foto: "images/cardapio-sobremesas.jpg",
      descricaoFoto: "Bolos e tortas sobre a bancada do buffet",
      itens: [
        { nome: "[Nome do item 1]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 2]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 3]", descricao: "[Descrição pendente]", preco: "R$ --,--" },
        { nome: "[Nome do item 4]", descricao: "[Descrição pendente]", preco: "R$ --,--" }
      ]
    }
  ],

  /* ---------- 6. IMAGENS ----------
     Todas as fotos ficam na pasta "images". O caminho é sempre "images/nome-da-foto.jpg".
     Use nomes sem acento, sem espaço e em minúsculas.
     Deixando "" (vazio), o site mostra um quadrado tracejado de aviso no lugar da foto.
     "posicao" (opcional) escolhe a parte da foto que aparece quando ela é cortada:
     "center" (meio), "top" (topo), "bottom" (base), "center 30%" (um pouco acima do meio). */
  imagens: {
    hero: "images/hero.jpg",   // foto na moldura em arco da primeira tela
    descricaoHero: "Salão do Verde Vivo Café com buffet e luminárias de palha no teto",
    posicaoHero: "center",
    heroFundo: "",             // opcional: foto de fundo em tela cheia (só use se tiver foto grande, 1920 px de largura)
    escurecimentoHero: 0.6,    // 0 = foto original, 1 = bem escura (vale para heroFundo)

    sobre: "images/sobre-salao.jpg",   // foto ao lado do texto "Um lugar para parar..."
    descricaoSobre: "Salão com mesas de madeira e janelas amplas",
    posicaoSobre: "center",

    fundoExperiencia: "",      // opcional: foto de fundo da faixa verde "A experiência"
    escurecimentoExperiencia: 0.75,

    // GALERIA PRINCIPAL. Para adicionar uma foto, copie uma linha e cole abaixo. Para remover, apague a linha.
    // A 1ª foto aparece grande, a 4ª aparece alta e a 5ª aparece larga. Com 7 fotos a grade fica completa.
    galeria: [
      { arquivo: "images/galeria-01.jpg", descricao: "Buffet com parede decorada com plantas", posicao: "center 30%" },
      { arquivo: "images/galeria-02.jpg", descricao: "Balcão do buffet com travessas e panelas", posicao: "center" },
      { arquivo: "images/galeria-03.jpg", descricao: "Buffet com taças pequenas em prateleira de vidro", posicao: "center 35%" },
      { arquivo: "images/galeria-04.jpg", descricao: "Bolo com cobertura de chocolate", posicao: "center 60%" },
      { arquivo: "images/galeria-05.jpg", descricao: "Equipe da cozinha ao lado do buffet", posicao: "center 40%" },
      { arquivo: "images/galeria-06.jpg", descricao: "Cliente à mesa ao lado da janela, com vista para o verde", posicao: "center 40%" },
      { arquivo: "images/galeria-07.jpg", descricao: "Fachada do restaurante com letreiro laranja", posicao: "center 45%" }
    ],

    // GALERIA SECUNDÁRIA (seção do Instagram): "link" é opcional. Se vazio, abre o perfil.
    instagram: [
      { arquivo: "images/instagram-01.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" },
      { arquivo: "images/instagram-02.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" },
      { arquivo: "images/instagram-03.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" },
      { arquivo: "images/instagram-04.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" },
      { arquivo: "images/instagram-05.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" },
      { arquivo: "images/instagram-06.jpg", link: "", descricao: "Publicação do Instagram do Verde Vivo Café" }
    ]
  }
};
