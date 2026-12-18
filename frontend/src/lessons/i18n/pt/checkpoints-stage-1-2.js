// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Zero & N5 (Lessons 1–40)
 * checkpoint kanji memory cues, PILOT_CHECKPOINT questions, and
 * reading-practice dialogues (groups 10-12 through 38-40).
 */

/** @type {Record<string, string>} */
export const CHECKPOINT_KANJI_CUES = {
  // PILOT_CHECKPOINT & CHECKPOINT_GROUPS (end <= 40)
  食: "Imagine uma tigela de comida tampada: levante a tampa antes de comer.",
  飲: "Imagine comida de um lado e uma boca aberta do outro, pronta para beber.",
  行: "Imagine caminhos que se cruzam em um cruzamento: escolha uma direção e vá.",
  雨: "Imagine gotas de chuva presas sob o telhado de 雨.",
  私: "Imagine uma etiqueta pessoal dizendo 私 na sua própria bolsa: ela pertence a mim.",
  店: "Imagine uma placa de loja pendurada sob um pequeno telhado em 店.",
  半: "Imagine cortar o mostrador de um relógio bem ao meio: 半 (meia) hora.",
  早: "Imagine o sol 日 nascendo sobre um despertador para começar cedo.",
  隣: "Imagine bater na parede entre a sua casa e a do vizinho em 隣.",
  趣: "Imagine um ingresso de passatempo marcado com 趣: seus interesses fazem você se mexer.",
  季: "Imagine um calendário de estações virando a página sob o caractere 季.",
  新: "Imagine um trem novinho em folha 新 brilhando na plataforma.",
  顔: "Imagine um rosto espiando por trás do caractere 顔.",

  // Additional kanji cues surfaced by buildCheckpointMaterial for groups with end <= 40
  電: "Imagine 電 se acendendo como um letreiro elétrico durante uma tempestade.",
  気: "Imagine 気 flutuando pelo ar como o clima de um ambiente.",
  病: "Imagine 病 em uma cama onde alguém descansa enquanto se sente doente.",
  箸: "Imagine um par de hashis 箸 apoiados sobre uma tigela de arroz.",
  橋: "Imagine 橋 como uma placa na entrada de uma ponte sobre um rio.",
  願: "Imagine um pedido 願 escrito em um pequeno cartão e erguido com esperança.",
  会: "Imagine amigos se encontrando sob uma placa marcada com 会.",
  何: "Imagine um ponto de interrogação pendurado em 何 sempre que você pergunta o quê.",
  時: "Imagine um relógio com 時 no meio, marcando a hora.",
  高: "Imagine uma torre alta com 高 no ponto mais alto.",
  安: "Imagine 安 em uma etiqueta de preço que deixa a sua carteira tranquila.",
  上: "Imagine uma seta acima de uma linha apontando para cima em 上.",
  下: "Imagine uma seta abaixo de uma linha apontando para baixo em 下.",
  買: "Imagine uma cesta de compras com 買 na etiqueta do caixa.",
  待: "Imagine 待 em um banco onde você espera por um amigo.",
  味: "Imagine 味 em uma colher logo antes de provar uma refeição.",
  好: "Imagine 好 em um adesivo em formato de coração para algo de que você gosta.",
  一: "Imagine um único traço reto de pincel: 一.",
  度: "Imagine um contador marcado com 度 dando um clique a cada vez.",
  前: "Imagine 前 na primeira placa de uma fila: ele vem antes dos outros.",
  後: "Imagine 後 no fim de uma fila, depois de todo mundo.",
};

/** @type {Record<string, { category: string, prompt: string, explanation: string }>} */
export const PILOT_QUESTIONS = {
  particle: {
    category: "Gramática",
    prompt: "Qual partícula marca 誰 como o sujeito desconhecido em “Quem vai vir?”",
    explanation: "誰が来ますか pergunta quem vai vir: が marca o sujeito desconhecido.",
  },
  grammar: {
    category: "Gramática",
    prompt: "Qual forma significa “não bebeu” de maneira polida?",
    explanation: "飲み é o radical; ませんでした forma o passado negativo polido.",
  },
  vocabulary: {
    category: "Vocabulário",
    prompt: "Qual palavra significa “comer”?",
    explanation: "食べる (たべる) significa comer; 飲む significa beber.",
  },
  kanji: {
    category: "Kanji",
    prompt: "Qual kanji aparece em のむ («beber»)?",
    explanation: "飲 aparece em 飲む, lido のむ. O kana む completa essa palavra.",
  },
};

/** @type {Record<string, Array<{ lines: string[] }>>} */
export const READING_PRACTICES_STAGE_1_2 = {
  "10-12": [
    {
      lines: [
        "Leo: Muito prazer. Eu sou o Leo.",
        "Mika: Muito prazer. Eu sou a Mika.",
        "Leo: Você é estudante, Mika?",
        "Mika: Não, eu não sou estudante.",
      ],
    },
    {
      lines: [
        "Kenji: Aqui está o seu café.",
        "Leo: Muito obrigado.",
        "Mika: É o seu café, Leo.",
        "Leo: Muito obrigado!",
      ],
    },
  ],
  "13-14": [
    {
      lines: [
        "Mika: O que você comeu de manhã?",
        "Leo: Comi pão. Não bebi café.",
        "Mika: Hoje é chá?",
        "Leo: Sim, vou beber chá.",
      ],
    },
    {
      lines: [
        "Leo: Quem vem hoje?",
        "Mika: O Kenji vem.",
        "Leo: Você também vem, Mika?",
        "Mika: Sim, eu vou.",
      ],
    },
  ],
  "15-17": [
    {
      lines: [
        "Leo: Com licença. O que é isso?",
        "Atendente: Isto é chá.",
        "Leo: Qual é gostoso?",
        "Atendente: Eu recomendo este.",
      ],
    },
    {
      lines: [
        "Mika: Você vai a algum lugar hoje?",
        "Leo: Não, não vou a lugar nenhum.",
        "Mika: Quer beber alguma coisa?",
        "Leo: Sim, um chá, por favor.",
      ],
    },
  ],
  "18-19": [
    {
      lines: [
        "Leo: A que horas vamos nos encontrar?",
        "Mika: Que tal às quatro e meia?",
        "Leo: Certo, te encontro na estação.",
      ],
    },
    {
      lines: [
        "Mika: Quando você estuda japonês?",
        "Leo: Geralmente estudo trinta minutos à noite.",
        "Mika: Todos os dias?",
        "Leo: Sim, e às vezes estudo de manhã também.",
      ],
    },
  ],
  "20-21": [
    {
      lines: [
        "Mika: Este quarto é silencioso, não é?",
        "Leo: Sim. Aquele gato também é silencioso.",
        "Mika: Mas essa caixa é pequena demais.",
        "Leo: Verdade. Vou escolher uma caixa grande.",
      ],
    },
    {
      lines: [
        "Leo: Este chá está quente.",
        "Leo: Vou beber devagar.",
        "Leo: Ah, já ficou frio.",
        "Kenji: Foi devagar demais, né?",
      ],
    },
  ],
  "22-25": [
    {
      lines: [
        "Leo: O que há em cima da escrivaninha?",
        "Mika: Há livros, canetas e outras coisas. Há um gato também.",
        "Leo: Quantas canetas há?",
        "Mika: Há duas.",
      ],
    },
    {
      lines: [
        "Leo: Vocês têm chá e café?",
        "Kenji: Sim, temos chá e café.",
        "Leo: Um chá, por favor.",
        "Kenji: Pois não, um chá.",
      ],
    },
  ],
  "26-29": [
    {
      lines: [
        "Mika: Está chovendo, né?",
        "Leo: Sim. Você trouxe guarda-chuva?",
        "Mika: Não, não trouxe.",
        "Leo: Por favor, use este guarda-chuva.",
      ],
    },
    {
      lines: [
        "Kenji: Um cardápio foi colocado sobre a mesa.",
        "Leo: Já posso fazer o pedido?",
        "Kenji: Sim. Por favor, escolha sem pressa.",
      ],
    },
  ],
  "30-32": [
    {
      lines: [
        "Mika: O que você gostaria de fazer neste fim de semana?",
        "Leo: Gostaria de ir ao parque tirar fotos.",
        "Mika: Você gosta de tirar fotos?",
        "Leo: Sim, mas ainda não sou bom nisso.",
      ],
    },
    {
      lines: [
        "Leo: Eu cozinho enquanto ouço música.",
        "Mika: O que você pretende fazer hoje?",
        "Leo: Pretendo fazer curry.",
      ],
    },
  ],
  "33-34": [
    {
      lines: [
        "Mika: Qual é mais barata, esta loja ou aquela?",
        "Leo: Esta loja é mais barata.",
        "Mika: Então vamos comprar pão aqui.",
      ],
    },
    {
      lines: [
        "Leo: Você já foi ao Monte Takao?",
        "Mika: Sim. Caminhei nas montanhas e tirei fotos, entre outras coisas.",
        "Leo: Eu também gostaria de ir.",
      ],
    },
  ],
  "35-37": [
    {
      lines: [
        "Mika: Está chovendo, então vou levar um guarda-chuva.",
        "Leo: Antes de sairmos, quer tomar um chá?",
        "Mika: Boa ideia. Mas precisamos sair cedo.",
      ],
    },
    {
      lines: [
        "Leo: Vamos ver um filme depois da prova?",
        "Mika: Sim. Mas, por enquanto, é melhor você estudar.",
        "Leo: Verdade. Vou me esforçar.",
      ],
    },
  ],
  "38-40": [
    {
      lines: [
        "Mika: Dei ao Leo uma lembrança de Quioto.",
        "Leo: Muito obrigado. Que caixa bonita.",
        "Mika: É chá, sabia?",
      ],
    },
    {
      lines: [
        "Kenji: Esse guarda-chuva é muito bonito.",
        "Leo: A Mika me deu.",
        "Kenji: Provavelmente vai chover amanhã, então você vai poder usar.",
      ],
    },
  ],
};
