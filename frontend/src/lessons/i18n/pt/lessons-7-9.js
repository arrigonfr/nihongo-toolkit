// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 7–9
 * (pitch-accent-and-devoicing, how-kanji-actually-work, typing-japanese-ime-survival)
 * and their wrap-ups.
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const WRAP_UPS_7_9 = {
  "pitch-accent-and-devoicing":
    "As palavras em japonês têm padrões de altura aguda e grave em vez de acento tônico como no inglês ou no português. As vogais い e う podem ficar ensurdecidas em certos contextos, incluindo o final de です; o som de R em japonês é geralmente um toque leve da língua.",
  "how-kanji-actually-work":
    "Os componentes dos kanji podem dar pistas sobre o significado ou a pronúncia, embora essas pistas não sejam regras universais. Muitos caracteres têm leituras **on'yomi** e **kun'yomi**; aprenda as leituras dentro de palavras e reconheça o okurigana como as terminações em kana ligadas a algumas palavras com kanji.",
  "typing-japanese-ime-survival":
    "Um IME japonês converte letras latinas digitadas em kana e oferece candidatos em kanji. Convenções comuns de digitação incluem `nn` para ん, consoante duplicada ou `xtsu` para o っ pequeno e `wo` para を; confira o candidato de conversão antes de confirmar.",
};

export const LESSONS_7_9 = {
  "pitch-accent-and-devoicing": {
    status: "draft",
    hook: {
      setting: "12h20 · Um restaurante movimentado de udon a três minutos da Estação Kichijōji",
      text: "Leo treinou sua frase de pedido seis vezes no corredor e a entrega à equipe do restaurante de udon com clareza teatral: 'Su-mi-ma-sen! Ha-shi o ku-da-sai!' Cada vogal sai nítida, redonda e articulada com carinho — inclusive o 'u' no final de 'desu' quando ele acrescenta 'oishii des-UU!' Do outro lado do balcão de madeira, Mika segura um sorrisinho atrás da xícara de chá. A atendente traz os hashis alegremente, então a missão é cumprida — ainda assim, Leo percebe que, quando Mika diz exatamente as mesmas palavras, o japonês dela desliza como água sobre pedrinhas lisas, enquanto o dele soa como um GPS educado anunciando a próxima rotatória. 'Você está pronunciando cada vogal como se ela estivesse pagando aluguel', diz Mika. 'O japonês sussurra algumas delas — e toca uma pequena melodia de duas notas no resto.'",
    },
    sections: {
      "pitch-vs-stress": {
        heading: "Alto e Baixo, Não Forte e Fraco: Conheça o Pitch Accent",
        blocks: [
          {
            paragraphs: [
              "Se você fala português ou inglês, está acostumado a deixar uma sílaba da palavra mais forte, mais longa e mais pesada: 'to-MA-te', 'ja-po-NÊS'. Isso é acento tônico (de intensidade). O japonês não martela uma batida com volume. Em vez disso, o japonês padrão de Tóquio usa acento de altura, ou pitch accent (高低アクセント): cada batida de mora se acomoda perfeitamente em uma nota **alta** ou em uma nota **baixa**, como um xilofone de duas teclas.",
              "A melhor notícia? O pitch accent é muito mais simples do que os tons do mandarim ou do vietnamita. Você nunca precisa subir e descer a voz dentro de uma única sílaba. Na verdade, existe apenas uma pergunta para qualquer palavra em japonês: **onde, se houver queda, o tom cai de Alto para Baixo?** Assim que uma palavra cai, ela permanece baixa até o fim. Melhor ainda: as duas primeiras batidas de qualquer palavra no japonês padrão de Tóquio são sempre diferentes — se a batida 1 for Baixa, a batida 2 sobe para Alta; se a batida 1 começar Alta, a batida 2 cai imediatamente para Baixa.",
              "Essa pequena queda de alto para baixo explica o trio clássico dos livros didáticos com que todo mundo adora brincar. Diga はし começando Alto e caindo para Baixo (HA-shi), e você quer dizer **hashi / pauzinhos** (箸). Diga はし começando Baixo, subindo para Alto (ha-SHI) e caindo na partícula seguinte, e você quer dizer **ponte** (橋). Mantenha-o subindo e nivelado até a partícula seguinte (ha-SHI-ga), e você quer dizer **borda** (端). Os mesmos kana, o mesmo ritmo — melodia de duas notas diferente.",
            ],
          },
          {
            title: "Pares Famosos de Duas Notas (O Contexto Sempre Ajuda!)",
            items: [
              {
                en: "Hashis, por favor.",
                literal: "Hashis [objeto] por-favor-dê.",
                note: "箸 (hashis) cai logo depois de は: HA-shi (Alto–Baixo). Em um restaurante, ninguém vai te entregar uma ponte, então relaxe — o contexto continua te salvando.",
              },
              {
                en: "Vou atravessar aquela ponte.",
                literal: "Aquela ponte [objeto] atravessar.",
                note: "橋 (ponte) sobe em し e cai em を: ha-SHI-o (Baixo–Alto–Baixo).",
              },
              {
                en: "Está chovendo.",
                literal: "Chuva [sujeito] caindo-está.",
                note: "雨 (chuva) começa Alto e cai: A-me (Alto–Baixo). Inverta para Baixo–Alto (a-ME) e você tem 飴 (bala/doce).",
              },
              {
                en: "Meu trabalho atual é divertido.",
                literal: "De-agora trabalho quanto-a, divertido é.",
                note: "Repare como いま (I-ma, Alto–Baixo) contrasta com しごと plano-ascendente (shi-GO-TO, Baixo–Alto–Alto).",
              },
            ],
          },
          {
            title: "NÃO Decore Números de Pitch no Terceiro Dia",
            body: "De tempos em tempos, um iniciante cai em uma toca de coelho na internet e se recusa a falar até decorar diagramas de pitch accent de 5.000 palavras. Por favor, não faça isso! O contexto resolve 99% dos homófonos automaticamente. No Estágio 1, sua única missão é a percepção: ouça a melodia suave de alto/baixo nos áudios nativos em vez de bater nas palavras com acento tônico pesado.",
          },
        ],
      },
      "vowel-devoicing": {
        heading: "As Vogais Fantasmas: Por Que です Soa Como 'Des' e すき Soa Como 'Ski'",
        blocks: [
          {
            paragraphs: [
              "Agora o segredo que instantaneamente deixa seu japonês falado dez vezes mais natural: o **ensurdecimento de vogais** (母音の無声化). Ouça com atenção qualquer falante nativo dizendo ありがとうございます (muito obrigado) ou 好きです (eu gosto). Você raramente ouvirá um 'ma-SUUU' ou 'de-SUUU' retumbante no final. Em vez disso, ouvirá um 'mas' e um 'des' nítidos e arejados — e 好きです soa quase como 'ski-des'.",
              "Por que essas vogais somem? Na verdade, elas não desaparecem do metrônomo de mora — sua boca ainda faz o formato delas por uma fração de batida, você apenas desliga as cordas vocais e as sussurra! Especificamente, as duas vogais mais fechadas do japonês — **い (i)** e **う (u)** — adoram ficar silenciosas quando ficam espremidas entre duas consoantes surdas (como k, s, sh, t, ch, ts, h, f, p) ou quando aparecem bem no final de uma forma polida como です ou 〜ます.",
              "Veja as palavras do dia a dia em que isso acontece automaticamente: すき (好き, gostar → 's[u]ki'), ひと (人, pessoa → 'h[i]to'), した (下, embaixo → 'sh[i]ta'), ききます (聞きます, ouvir → 'k[i]kimas[u]') e しました (fiz → 'sh[i]mash[i]ta'). Perceba que a vogal nunca é acentuada nem gritada — ela respira baixinho como o vapor saindo de uma tigela quente de udon.",
            ],
          },
          {
            title: "Pronunciar Demais o 'U' Final em です e ます",
            wrong: {
              literal: "Oishii des-UUU! ('u' final fortemente sonorizado e alongado).",
            },
            right: {
              en: "Está delicioso! ('u' final leve e sussurrado — quase 'oishii des').",
            },
            explanation:
              "Embora alongar o 'u' em です ainda seja compreendido, soa duro ou exageradamente dramático na conversa normal. Deixe o う final de です e 〜ます evaporar suavemente no ar mantendo a batida organizada.",
          },
          {
            title: "Teste de Som no Balcão de Udon",
            location: "Restaurante de udon perto do Parque Inokashira",
            lines: [
              {
                role: "testando uma terminação mais leve",
                en: "Mika, eu realmente gosto deste udon.",
                literal: "Mika-san, este udon, realmente gostar é.",
              },
              {
                en: "Uau, esse 'suki desu' de agora soou super natural!",
                literal: "Oh, o 'suki desu' de-agora, super natural foi [ênfase]!",
              },
              {
                en: "Sério mesmo? Eu sussurrei os dois sons de 'su' bem baixinho.",
                literal: "Verdade é [pergunta]? 'Su' e 'su' [objeto] baixinho sussurrei.",
              },
              {
                role: "sorrindo largo",
                en: "Perfeito. Na próxima, vamos garantir que você não confunda 'chuva' com 'bala'.",
                literal: "Perfeição. Próxima quanto-a, 'chuva' e 'bala' [objeto] não-errar para-que vamos-fazer [né].",
              },
            ],
            punchline:
              "Leo tenta sussurrar しました três vezes seguidas, acaba soando como um aquecedor muito educado e decide que dois acertos em três já são vitória.",
          },
        ],
      },
      "the-japanese-r-and-n": {
        heading: "Domando o R Japonês e o ん Camaleão",
        blocks: [
          {
            paragraphs: [
              "Dois últimos segredos sonoros completam seu ouvido de iniciante. O primeiro é a famosa fileira do R japonês (ら・り・る・れ・ろ). Falantes de inglês costumam enrolar a língua para trás como um pirata ('arrr'), e falantes de português às vezes soltam um 'rr' forte de garganta — ambos soam pesados em japonês. O R japonês é, na verdade, um único **toque** ultrarrápido da ponta da língua contra a crista logo atrás dos dentes superiores da frente — praticamente idêntico ao 'r' brando de 'caro' ou 'pera' em português! Dê um toque leve uma vez em ラーメン (rāmen) e ありがとう (arigatō), e ele deslizará sem esforço.",
              "O segundo é nosso velho amigo ん, o camaleão vocal. Como ん se adapta à consoante que vem logo depois, você não precisa forçar um 'n' rígido toda vez. Antes de p, b ou m — como em しんぶん (jornal) ou えんぴつ (lápis) — seus lábios se fecham antes, então ん soa naturalmente como 'm' (shimbun, empitsu). Antes de k ou g — como em てんき (tempo/clima) ou にほんご (japonês) — a parte de trás da língua sobe antes, fazendo um som suave de 'ng'. Antes de uma vogal ou no final de uma palavra, ele permanece como um leve zumbido nasal.",
              "O melhor de tudo é que sua boca já quer fazer essas transições suaves automaticamente! Assim que você para de brigar com o ん e deixa o R japonês virar um toque leve, suas frases deixam de parecer uma pista de obstáculos e começam a fluir como uma única respiração.",
            ],
          },
          {
            title: "Fluxo Suave com o R de Toque Leve e o ん Camaleão",
            items: [
              {
                en: "Muito obrigado.",
                literal: "Grato existe [polido].",
                note: "Dê um toque leve no り e sussurre o す final: a-ri-ga-tō go-za-i-mas[u].",
              },
              {
                en: "Eu comi lámen.",
                literal: "Lámen [objeto] comi.",
                note: "Um toque nítido em ラ, segure a barra de vogal longa ー e mantenha ました leve no し.",
              },
              {
                en: "Eu escrevo com lápis.",
                literal: "Com-lápis escrevo.",
                note: "Antes de ぴ, ん vira naturalmente um zumbido de 'm': e-m-pi-tsu (4 batidas).",
              },
              {
                en: "Estudar japonês é interessante.",
                literal: "De-japonês estudo quanto-a, interessante é.",
                note: "ん antes de ご e きょ suaviza em um deslize de 'ng', e ろ ganha um toque rápido.",
              },
            ],
          },
          {
            title: "Existem Sotaques de Pitch Regionais por Todo o Japão",
            body: "Se um dia você visitar Osaka ou Quioto, ouvirá os padrões de pitch se inverterem de um jeito encantador — no dialeto de Kansai, 橋 (ponte) e 箸 (hashis) trocam de melodia em comparação com Tóquio! Esse é mais um motivo para não entrar em pânico pela perfeição do pitch: falantes nativos de todo o Japão se entendem sem esforço mesmo quando suas melodias de altura são diferentes.",
          },
        ],
      },
      "shadowing-habit": {
        heading: "Seu Hábito Auditivo de Cinco Minutos: Shadowing com Áudio",
        blocks: [
          {
            paragraphs: [
              "Você não precisa de um doutorado em linguística para internalizar pitch, ensurdecimento e ritmo. O segredo usado por poliglotas e intérpretes é ridiculamente simples: **shadowing**. Clique no botão de alto-falante em uma frase curta em japonês aqui mesmo no Kōza, ouça uma vez sem ler romaji e repita em voz alta imediatamente — imitando a melodia e a respiração de quem fala como um eco brincalhão.",
              "Até dois minutos de shadowing por lição treinam seu ouvido mais rápido do que uma hora lendo regras de pronúncia. Repare onde a voz sobe suavemente, onde い e う desaparecem num sussurro e como cada mora marca o tempo feito um relógio calmo. Em uma semana, você vai começar a captar a melodia do japonês automaticamente em trens, animes e conversas reais.",
            ],
          },
          {
            title: "Uma Volta da Vitória em Duas Notas",
            location: "Caminhando de volta para a Estação Kichijōji",
            lines: [
              {
                en: "Obrigado pela refeição! Estava delicioso.",
                literal: "Banquete foi! Delicioso foi.",
              },
              {
                en: "Essa foi nota cem! Sua pronúncia ficou muito limpa.",
                literal: "A de-agora quanto-a, 100-pontos! Pronúncia [sujeito] super limpa ficou [né].",
              },
              {
                en: "Beleza! Agora vou derrotar os kanji!",
                literal: "Beleza! Próximo quanto-a, kanji [objeto] derroto!",
              },
              {
                role: "com a cara mais séria",
                en: "Não precisa derrotá-los — só faça amizade com eles.",
                literal: "Não-derrotar-está-bom porque, bons-amigos-se-torne.",
              },
            ],
            punchline:
              "Leo jura paz a todos os 2.136 kanji jōyō — pelo menos até ver um caractere de quinze traços em uma placa de lámen.",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "hashis, pauzinhos", note: "Pitch de Tóquio: Alto–Baixo (HA-shi)." },
      { meaning: "ponte", note: "Pitch de Tóquio: Baixo–Alto (ha-SHI + partícula baixa)." },
      { meaning: "chuva", note: "Pitch de Tóquio: Alto–Baixo (A-me)." },
      { meaning: "bala dura, doce", note: "Pitch de Tóquio: Baixo–Alto (a-ME)." },
      { meaning: "gostar, querido", note: "O う em す costuma ficar surdo: 's[u]ki'." },
      { meaning: "pessoa", note: "O い em ひ costuma ficar surdo: 'h[i]to'." },
      { meaning: "pronúncia", note: "4 batidas iguais: は・つ・お・ん." },
      {
        meaning: "obrigado pela refeição",
        note: "Dito depois de comer; o し e o た fluem com leveza.",
      },
    ],
    miniChecks: {
      "l3-q1": {
        prompt: "Em que o pitch accent japonês difere do acento tônico do inglês ou do português?",
        choices: [
          "O japonês grita a sílaba acentuada com muito mais volume e duração",
          "O japonês usa uma melodia de altura alta/baixa em batidas de duração igual, sem forçar o volume",
          "O japonês usa quatro tons ascendentes e descendentes dentro de cada vogal",
          "O japonês não tem nenhuma mudança de altura — toda palavra é monótona",
        ],
        explanation:
          "O japonês padrão mantém as batidas de mora com duração uniforme e usa um contorno simples de altura alta/baixa em vez de um acento tônico forte.",
      },
      "l3-q2": {
        prompt: "Por que palavras como です e すき costumam soar como 'des' e 'ski' no japonês natural?",
        choices: [
          "Os falantes estão usando gíria e cortando letras aleatoriamente",
          "As vogais い e う ficam naturalmente surdas (sussurradas) entre consoantes surdas ou em terminações polidas",
          "Os caracteres す e き não têm vogais em japonês",
          "Apenas pessoas em Tóquio cortam essas vogais",
        ],
        explanation:
          "O ensurdecimento de vogais é um recurso fonético normal e natural: い e う são sussurrados suavemente entre consoantes surdas (como s, k, sh, t) e no final de です / ます.",
      },
      "l3-q3": {
        prompt: "Qual som é mais próximo do R japonês em ラーメン e ありがとう?",
        choices: [
          "O 'r' enrolado de 'pirate' em inglês",
          "O 'rr' vibrante de 'perro' em espanhol",
          "O toque rápido da ponta da língua, como o 'r' brando de 'caro' ou o 't/d' em 'water' no inglês americano",
          "O 'l' pesado no final de 'ball' em inglês",
        ],
        explanation:
          "O R japonês é um único toque leve da ponta da língua contra a crista atrás dos dentes superiores da frente — bem entre um 'd', um 'l' e o 'r' brando do português e do espanhol.",
      },
      "l3-q4": {
        prompt: "Como ん soa naturalmente antes de ぴ em えんぴつ (lápis) ou de ぶ em しんぶん (jornal)?",
        choices: [
          "Ele desaparece completamente",
          "Ele vira um som duro de 'k'",
          "Ele soa naturalmente como 'm' porque seus lábios se fecham antes para p/b",
          "Ele vira uma vogal 'o' longa",
        ],
        explanation:
          "O ん silábico se adapta suavemente à consoante seguinte — fechando-se em um zumbido de 'm' antes de p, b e m enquanto ainda mantém sua batida completa de mora.",
      },
    },
    takeaway:
      "Você agora conhece o segredo por trás da fluidez natural do japonês: batidas de mora uniformes, uma melodia suave de alto/baixo, vogais い/う sussurradas e um único toque leve na fileira do R. A seguir, encaramos o mítico chefão final da ansiedade dos iniciantes — os kanji — e provamos que eles são bem mais amigáveis do que sua fama.",
    practiceTools: [
      {
        action: "Faça shadowing com áudio de kana",
        reason:
          "Ative o áudio no Kana e repita cada item em voz alta para praticar vogais nítidas e toques leves de R.",
      },
      {
        action: "Ouça pares de pitch",
        reason:
          "Procure palavras como 箸, 橋, 雨 e 好き e clique no ícone de alto-falante para ouvi-las em contexto natural.",
      },
      {
        action: "Teste o áudio de vocabulário N5",
        reason:
          "Pratique ouvir palavras cotidianas do N5 com o áudio ligado para treinar seu ouvido para ensurdecimento e ritmo.",
      },
    ],
  },

  "how-kanji-actually-work": {
    status: "draft",
    hook: {
      setting: "15h40 · Uma mesa de madeira tranquila nos fundos do Kissaten Kohaku",
      text: "Leo desliza seu caderno aberto pelo balcão como se estivesse entregando um bilhete de resgate. Na página esquerda, ele copiou o caractere 曜 (dia da semana, dezoito traços) doze vezes com uma caligrafia cada vez mais desesperada até que a décima segunda tentativa parece um pequeno acidente de bicicleta. 'Existem dois mil desses', geme Leo, apoiando a testa na madeira fria. 'Como alguém consegue enfiar dois mil desenhinhos num único cérebro humano?' Kenji-san pousa uma fatia de bolo, pega a caneta de Leo e desenha uma única coluna de três gotinhas — 氵 — ao lado de três caracteres completamente diferentes: 海 (mar), 泳 (nadar) e 洗 (lavar). 'Você está tentando decorar tijolos um grão de areia por vez', diz Kenji-san com calma. 'Kanji não são desenhos aleatórios. São kits de LEGO.'",
    },
    sections: {
      "radicals-and-components": {
        heading: "Kanji São Kits de LEGO, Não 2.000 Desenhos Aleatórios",
        blocks: [
          {
            paragraphs: [
              "A maioria dos iniciantes comete exatamente o mesmo erro que Leo acabou de cometer: encara um kanji complexo como 語 (idioma, catorze traços) e tenta decorar catorze linhas individuais em ordem. Isso é como tentar decorar a palavra 'inacreditável' memorizando a geometria exata de treze formas curvas e retas sem perceber 'in-' + 'acreditar' + '-ável'.",
              "Quase todo kanji complexo é montado a partir de uma pequena caixa de ferramentas de blocos reutilizáveis — cerca de duzentos componentes comuns, com uns cinquenta fazendo a maior parte do trabalho pesado. Olhe de perto para 語 (idioma): à esquerda está 言 (palavras/dizer); no canto superior direito está 五 (cinco); no canto inferior direito está 口 (boca). De repente, um monstro de catorze traços se reduz a três peças conhecidas: 'palavras faladas por cinco bocas = idioma!'",
              "A peça mais importante dentro de um kanji é o seu **radical** (部首, bushu), que geralmente dá uma pista enorme sobre a vizinhança de significado do caractere. Viu 氵 (o radical de água de três gotas) à esquerda? Quase certamente você está diante de líquidos ou água: 海 (oceano), 泳 (nadar), 洗 (lavar), 湯 (água quente). Viu 木 (árvore/madeira)? Você está na floresta: 林 (bosque — duas árvores!), 森 (floresta densa — três árvores!), 机 (escrivaninha). Viu 亻 (pessoa)? São ações humanas: 休 (descansar — uma pessoa encostada em uma árvore 木!), 体 (corpo), 住 (morar).",
            ],
          },
          {
            title: "Enxergando as Peças de LEGO Dentro de Kanji do Dia a Dia",
            items: [
              {
                en: "Árvore → bosque → floresta densa.",
                literal: "Uma árvore → duas árvores → três árvores.",
                note: "Uma progressão clássica de pictogramas: quando você conhece 木 (4 traços), 林 e 森 vêm praticamente de graça.",
              },
              {
                en: "Descansar (uma pessoa encostada em uma árvore).",
                literal: "Pessoa + árvore = descansar.",
                note: "O radical à esquerda 亻 é a forma lateral estreita de 人 (pessoa).",
              },
              {
                en: "Eu nado no mar.",
                literal: "No-mar nado.",
                note: "Tanto 海 (mar/oceano) quanto 泳 (nadar) carregam o radical de água 氵 à esquerda.",
              },
              {
                en: "Conversa em japonês.",
                literal: "De-japonês conversa.",
                note: "Tanto 語 (idioma) quanto 話 (falar/conversa) carregam o radical 言 (palavras/fala) à esquerda.",
              },
            ],
          },
          {
            title: "As Pistas Ocultas de Som (Kanji Fono-Semânticos)",
            body: "Mais de 70% dos kanji combinam uma **peça de significado** com uma **peça de som**! Por exemplo, o componente 青 (pronunciado sei em compostos) aparece dentro de 清 (limpo/puro, sei), 晴 (tempo ensolarado, sei), 静 (silencioso, sei) e 精 (espírito/refinado, sei). Mesmo quando você encontra um kanji inédito por aí, o lado direito dele muitas vezes sussurra a leitura para você.",
          },
        ],
      },
      "onyomi-vs-kunyomi": {
        heading: "Por Que Um Kanji Tem Duas Leituras: On'yomi vs. Kun'yomi",
        blocks: [
          {
            paragraphs: [
              "Agora vem a pergunta que assombra os sonhos de todo iniciante: por que raios o único kanji 山 (montanha) pode ser lido tanto **やま** (yama) quanto **さん** (san)? Os estudiosos japoneses antigos jogavam cara ou coroa toda terça-feira?",
              "Na verdade, a história é maravilhosamente lógica — e o inglês e o português fazem algo parecido! Em português, temos palavras do dia a dia como 'água' e 'mão', e também raízes eruditas como 'hidro-' e 'manu-' em palavras compostas ('hidrelétrica', 'manual'). O japonês já tinha uma língua falada completa quando a escrita chinesa chegou há mais de mil anos. Então, os falantes de japonês associaram **dois** tipos de leitura à maioria dos kanji:",
              "**Kun'yomi (訓読み, 'leitura de significado')** é a palavra nativa japonesa que já existia antes de os kanji chegarem — como やま (montanha), みず (água) ou たべる (comer). Você costuma ver kun'yomi quando um kanji aparece **sozinho** (山, 水) ou usa uma cauda de hiragana (食べる, 新しい). **On'yomi (音読み, 'leitura de som')** é a adaptação japonesa da pronúncia histórica chinesa — como サン (montanha), スイ (água) ou ショク (comer). Você costuma ver on'yomi quando **dois ou mais kanji dão os braços para formar uma palavra composta**: 富士山 (ふじさん, Monte Fuji), 水曜日 (すいようび, quarta-feira) ou 食事 (しょくじ, refeição).",
              "Aqui está a regra de ouro de estudo que economiza centenas de horas: **aprenda leituras dentro de palavras reais, não como flashcards isolados.** Não fique encarando 生 em pânico por causa das suas doze leituras possíveis — aprenda 先生 (せんせい, professor), 学生 (がくせい, estudante) e 生きる (いきる, viver). Seu cérebro lembra palavras sem esforço; leituras soltas evaporam antes do almoço.",
            ],
          },
          {
            title: "Kun'yomi (Sozinho / Com Cauda) vs. On'yomi (Compostos de Kanji)",
            items: [
              {
                en: "A montanha é alta. / Monte Fuji.",
                literal: "Montanha [sozinha: yama] alta é. / Fuji-montanha [composto: san].",
                note: "山 sozinho usa o kun'yomi nativo やま; o composto 富士山 usa o on'yomi さん.",
              },
              {
                en: "Eu bebo água. / Quarta-feira.",
                literal: "Água [sozinha: mizu] bebo. / Dia-da-água [composto: sui].",
                note: "水 sozinho é みず; dentro de 水曜日 (dia da água = quarta-feira), ele muda para すい.",
              },
              {
                en: "Um livro novo / jornal.",
                literal: "Novo [com cauda: atara-shii] livro / Novo-ouvir [composto: shin-bun].",
                note: "Com a cauda em hiragana しい, 新 é あたら; pareado com 聞, usa o on'yomi しん.",
              },
            ],
          },
          {
            title: "Tentar Decorar Todas as Leituras de Um Kanji Logo de Cara",
            wrong: {
              literal: "Decorar uma lista gigante e solta de sons desconectados para 生.",
            },
            right: {
              en: "Professor (sensei), estudante (gakusei), chope (nama bīru).",
            },
            explanation:
              "Tentar enfiar todas as leituras de um kanji isoladamente na cabeça causa esgotamento instantâneo. Aprenda cada leitura naturalmente dentro de uma palavra concreta que você realmente quer dizer ou ler.",
          },
        ],
      },
      "okurigana-and-furigana": {
        heading: "Caudas de Okurigana e Seu Melhor Amigo: O Furigana",
        blocks: [
          {
            paragraphs: [
              "Reparou naquelas letras de hiragana logo atrás dos kanji em palavras como 食べる (たべる, comer), 食べました (たべました, comi) e 高い (たかい, alto/caro)? Elas têm nome: **okurigana** (送り仮名, 'kana acompanhante'). O okurigana é uma sacada genial de design. O kanji guarda o significado central imutável (食 = comer), enquanto a cauda em hiragana cuida de todas as mudanças gramaticais — passado, negativo, forma polida — sem obrigar você a aprender um kanji novo para cada conjugação.",
              "O okurigana também funciona como uma dica de leitura embutida! Compare 行く (いく, ir) com 行う (おこなう, realizar): as diferentes caudas de hiragana dizem imediatamente qual palavra e qual leitura você está vendo. Da mesma forma, 食べる (たべる) termina em べる, enquanto 食事 (しょくじ, refeição) não tem cauda nenhuma em hiragana — sinalizando um composto em on'yomi.",
              "E sempre que você estiver lendo livros para estudantes, mangás, placas de trem ou aqui mesmo no NihongoToolkit, pequenos guias em hiragana chamados **furigana** (振り仮名) ficam pousados bem acima dos kanji como legendas prestativas. Ligue o Furigana no topo desta página sempre que precisar de uma mãozinha e desligue depois para testar seus olhos!",
            ],
          },
          {
            title: "Decifrando uma Placa Real Juntos",
            location: "Mesa dos fundos no Kissaten Kohaku",
            lines: [
              {
                role: "escrevendo 喫茶店 em um guardanapo",
                en: "Leo, olhe para estes três. Boca, grama e loja.",
                literal: "Leo-san, estes três [objeto] olhe-tente. Boca e grama e loja é [ênfase].",
              },
              {
                en: "Ah! Tem o radical de grama (艹) em cima de 茶! Porque chá é feito de folhas!",
                literal: "Ah! No-topo de-'chá' grama existe [né]! Chá quanto-a, folhas porque!",
              },
              {
                en: "Exatamente. 'Kissaten' significa literalmente uma loja para apreciar chá ou café.",
                literal:
                  "Desse-jeito. 'Kissaten' quanto-a, chá-e café [objeto] apreciar loja chamada significado é [ênfase].",
              },
              {
                en: "Kanji é meio que um jogo de detetive, né?",
                literal: "Falando-de-kanji, um-pouco jogo-de-detetive parece [né].",
              },
            ],
            punchline:
              "Leo para de desenhar bicicletas de dezoito traços e começa a avistar 艹 (grama) e 氵 (água) em todos os toldos da rua.",
          },
        ],
      },
      "stroke-order-and-lookup": {
        heading: "Três Hábitos Tranquilos para Aprender Kanji Sem Lágrimas",
        blocks: [
          {
            paragraphs: [
              "Você não precisa aprender todos os 2.136 kanji de uso diário este ano — nem mesmo nesta década. Dominar apenas os **primeiros 100 kanji do JLPT N5** já destrava cardápios, saídas de trem, datas, preços e placas básicas por todo o Japão. Melhor ainda: aprender a **ordem básica dos traços** (em geral de cima para baixo, da esquerda para a direita, horizontal antes de vertical) não é esnobismo de caligrafia — faz os aplicativos de busca por escrita à mão reconhecerem seus rabiscos com precisão e ajuda seus olhos a decifrar fontes bagunçadas em placas.",
              "Quando avistar um kanji desconhecido por aí, use a checagem de detetive em três passos: primeiro, procure um radical conhecido (água, árvore, pessoa, fala) para estimar a área de significado; segundo, veja se ele tem okurigana (provável kun'yomi) ou está dentro de um par de kanji (provável on'yomi); terceiro, pesquise no **Kanji Chizuchō** ou no **Kotoba** e aprenda-o dentro de uma ou duas palavras muito usadas. Kanji é uma maratona de curiosidade, não uma corrida de sofrimento.",
            ],
          },
          {
            title: "Mochi Aprova Um Kanji",
            location: "Mesa da janela, Kissaten Kohaku",
            lines: [
              {
                en: "Leo, até o kanji de gato (猫) tem grama (艹) no canto superior direito.",
                literal: "Leo, do-kanji de-gato '猫' no-topo-da-direita também grama existe [ênfase].",
              },
              {
                en: "Espera — animal à esquerda (犭), muda de arroz à direita (苗)... um animal que protege plantações de arroz?",
                literal:
                  "Hã, esquerda quanto-a animal, direita quanto-a muda de-campo-de-arroz... campo-de-arroz [objeto] protege animal?",
              },
              {
                en: "Sim! E dizem que a leitura antiga de 苗 até parecia o som de 'miau'!",
                literal: "Certo! Além-disso 'myao' [citação] ao-som do-miado também se-parece ouvi-dizer.",
              },
            ],
            punchline:
              "Mochi boceja majestosamente no peitoril da janela, completamente indiferente ao fato de seu kanji ser um trocadilho de 2.000 anos com 'miau'.",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "kanji (caracteres chineses)", note: "Composto em on'yomi: 漢 + 字." },
      {
        meaning: "radical de kanji",
        note: "O componente-chave de significado usado para indexar kanji.",
      },
      {
        meaning: "on'yomi (leitura de origem chinesa)",
        note: "Comum em compostos com vários kanji.",
      },
      {
        meaning: "kun'yomi (leitura nativa japonesa)",
        note: "Comum em kanji sozinhos ou com okurigana.",
      },
      {
        meaning: "furigana (kana de apoio à leitura)",
        note: "Kana pequenos impressos acima dos kanji.",
      },
      { meaning: "montanha", note: "Kun'yomi やま; on'yomi サン (富士山)." },
      { meaning: "água", note: "Kun'yomi みず; on'yomi スイ (水曜日)." },
      { meaning: "descansar", note: "Pessoa (亻) + árvore (木) + okurigana む." },
      { meaning: "gato", note: "Radical de animal (犭) + muda (苗)." },
    ],
    miniChecks: {
      "l4-q1": {
        prompt: "Que pista útil o radical 氵 dá em 海 (oceano), 泳 (nadar) e 洗 (lavar)?",
        choices: [
          "Todos têm exatamente a mesma pronúncia",
          "Todos pertencem à área de significado de água ou líquidos",
          "Todos são estrangeirismos em katakana",
          "Todos são verbos com três traços",
        ],
        explanation:
          "Os radicais (部首) agrupam os kanji por vizinhança de significado — 氵 é a forma lateral de 水 (água), dando uma pista imediata de que o caractere tem relação com água ou líquidos.",
      },
      "l4-q2": {
        prompt: "Quando um kanji tem MAIS chance de usar seu on'yomi (leitura de origem chinesa)?",
        choices: [
          "Quando aparece completamente sozinho como substantivo",
          "Quando tem uma longa cauda de hiragana presa a ele",
          "Quando dois ou mais kanji se combinam em uma palavra composta (como 水曜日 ou 新聞)",
          "Somente quando escrito em livros verticais",
        ],
        explanation:
          "Compostos de vários kanji (熟語) geralmente usam on'yomi (como 水曜日 すいようび), enquanto kanji sozinhos (水 みず) e kanji com okurigana (新しい あたらしい) geralmente usam kun'yomi.",
      },
      "l4-q3": {
        prompt: "Qual é a função do okurigana — as letras de hiragana como べる em 食べる ou しい em 新しい?",
        choices: [
          "Decoram o kanji para equilíbrio estético",
          "Mostram terminações gramaticais/conjugações e ajudam a distinguir leituras",
          "Substituem espaços entre palavras em português",
          "Marcam a palavra como um estrangeirismo",
        ],
        explanation:
          "O okurigana permite que o kanji mantenha o significado central fixo enquanto o hiragana final cuida de tempo verbal, polidez e conjugação — além de sinalizar a leitura correta.",
      },
      "l4-q4": {
        prompt: "Qual é a maneira mais eficaz de um iniciante aprender leituras de kanji?",
        choices: [
          "Decorar cada on'yomi e kun'yomi de um kanji antes de ver qualquer palavra",
          "Evitar kanji completamente até o JLPT N2",
          "Aprender cada leitura naturalmente dentro de palavras reais e úteis",
          "Estudar primeiro apenas caracteres com 15 ou mais traços",
        ],
        explanation:
          "Aprender leituras dentro de palavras reais (como 先生 e 学生 para 生) fixa tudo em contexto e evita o esgotamento de decorar listas de sons desconectados.",
      },
    },
    takeaway:
      "Os kanji são kits modulares de LEGO construídos com radicais, pistas sonoras e caudas de okurigana — não 2.000 desenhos aleatórios. A seguir, vamos colocar seus dedos em movimento: como digitar hiragana, katakana e kanji sem esforço em qualquer celular ou computador.",
    practiceTools: [
      {
        action: "Explore radicais e compostos",
        reason:
          "Pesquise qualquer kanji da lição de hoje (como 水, 木, 休 ou 猫) para inspecionar seus componentes e compostos reais.",
      },
      {
        action: "Pratique significados de kanji N5",
        reason: "Comece a reconhecer significados essenciais de kanji JLPT N5 em rodadas curtas e sem pressão.",
      },
      {
        action: "Pratique on'yomi e kun'yomi",
        reason: "Filtre por N5 e treine o reconhecimento de leituras assim que começar a pegar palavras comuns.",
      },
    ],
  },

  "typing-japanese-ime-survival": {
    status: "draft",
    hook: {
      setting: "18h12 · Esperando do lado de fora da Estação Kichijōji com um teclado de celular teimoso",
      text: "Leo acabou de instalar seu primeiro teclado japonês no notebook e no celular, sentindo-se absurdamente orgulhoso — até tentar mandar para Mika uma atualização simples de cinco palavras: 'Já estou na estação.' Dez segundos depois, sua tela de algum modo contém um 'n' perdido, um つ em tamanho normal onde deveria morar um っ minúsculo e uma conversão de kanji que anuncia por acidente que ele está 'no líquido'. Do outro lado da praça, o celular de Mika vibra, ela lê a mensagem de Leo, ergue os olhos com admiração genuína e caminha até ele rindo. 'Bem-vindo ao IME japonês', diz ela, tocando a tela dele. 'Você não precisa de uma máquina de escrever japonesa de 2.000 teclas — só precisa de seis truquezinhos de teclado.'",
    },
    sections: {
      "how-an-ime-works": {
        heading: "Como o IME Japonês Transforma Teclas Comuns em Três Sistemas de Escrita",
        blocks: [
          {
            paragraphs: [
              "Se você já se perguntou como trabalhadores de escritório no Japão digitam 100 palavras por minuto sem um teclado do tamanho de uma mesa de pingue-pongue, a resposta é um software embutido chamado **IME** (Input Method Editor). Quase todo computador e smartphone já vem com um — basta adicionar 'Japonês (Romaji)' nas configurações de teclado do sistema. No celular, muitos moradores locais também adoram o teclado 'flick' de 12 teclas, em que você toca em あ e desliza para a esquerda para い, para cima para う, para a direita para え e para baixo para お — fique à vontade para experimentar qualquer um dos dois!",
              "Com um IME de Romaji, digitar funciona em dois passos suaves. Primeiro, você digita letras fonéticas em romaji, e o IME as converte ao vivo em hiragana sublinhado: digite `nihongo` e sua tela mostra `にほんご`. Segundo, você pressiona **Espaço** (ou toca em uma sugestão no celular), e o IME converte esse hiragana no kanji ou katakana correspondente: `日本語`. Pressione **Enter** para confirmar e siga em frente.",
              "Como o japonês tem muitos homófonos — palavras com a mesma leitura, mas kanji diferentes, como はし (箸 hashis vs. 橋 ponte) ou かみ (紙 papel vs. 髪 cabelo vs. 神 deus) — pressionar Espaço uma segunda vez abre uma lista suspensa de candidatos para você escolher exatamente o kanji que quis dizer. Digitar em japonês na verdade **fortalece** sua leitura, porque você verifica o tempo todo se o kanji sugerido combina com o seu significado!",
            ],
          },
          {
            title: "Das Teclas em Romaji ao Japonês Pronto",
            items: [
              {
                en: "Estou na estação agora.",
                literal: "Agora, na-estação existo.",
                note: "Digite `ima` [Espaço] `,` `eki` [Espaço] `niimasu` [Enter]. Sempre dê uma olhada em `駅` (estação) para não escolher `液` (líquido)!",
              },
              {
                en: "Eu digito japonês.",
                literal: "Japonês [objeto] digitação-faço.",
                note: "Digite `nihongo` `wo` `nyuuryoku` `shimasu` — lembre-se de que `wo` invoca を!",
              },
              {
                en: "Eu bebo café.",
                literal: "Café [objeto] bebo.",
                note: "Digite `ko-hi-` (usando a tecla de hífen `-` para a barra do katakana ー) e pressione Espaço para converter em コーヒー.",
              },
            ],
          },
          {
            title: "Você Pode Praticar Digitação Aqui Mesmo Sem Instalar Nada",
            body: "Várias ferramentas de prática do NihongoToolkit — incluindo Kana, Yomi, Katsuyō e Shiritori — trazem conversão embutida de romaji para kana com WanaKana. Isso significa que você pode treinar exatamente os mesmos hábitos de digitação do IME direto no navegador antes de mudar o teclado do seu notebook inteiro.",
          },
        ],
      },
      "the-six-ime-tricks": {
        heading: "Os Seis Truquezinhos de Teclado Que Todo Mundo Queria Ter Aprendido no Primeiro Dia",
        blocks: [
          {
            paragraphs: [
              "Noventa por cento da digitação em japonês é totalmente óbvia (`ka` → か, `sushi` → すし). Os dez por cento restantes são onde absolutamente todo iniciante trava — e todas as seis peculiaridades cabem em um único post-it.",
              "**Truque 1: Digite `nn` para o ん silábico.** Antes de uma consoante como `t` ou `k`, um único `n` se converte automaticamente (`kantan` → かんたん). Mas antes de uma vogal, de `y` ou no final de uma palavra, um único `n` fica esperando avidamente para se combinar (`na`, `ni`, `nya`). Digitar **`nn`** força um ん limpo todas as vezes — assim `kinnyoubi` gera きんようび (金曜日, sexta-feira) em vez de きにょうび, e `konnnichiwa` gera こんにちは!",
              "**Truque 2: Duplique a consoante seguinte para o っ pequeno.** Quer digitar きって (selo) ou ちょっと (um pouco)? Basta duplicar a consoante logo depois da pausa: `kitte` → きって, `chotto` → ちょっと, `kissaten` → きっさてん. E se você precisar de um kana pequeno sozinho — como um dramático `あっ！` ou os pequenos `ぁ・ぃ・ぅ・ぇ・ぉ・ゃ・ゅ・ょ・っ` — basta colocar **`x`** ou **`l`** na frente: `xtsu` ou `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
              "**Truque 3: Digite `wo` para a partícula を, `ha` para は e `he` para へ.** Mesmo que você *fale* `wa`, `e` e `o` para essas três partículas, seu teclado precisa dos nomes de grafia delas: `ha` → は, `he` → へ e `wo` → を. **Truque 4: Use a tecla de hífen `-` para a barra de vogal longa do katakana ー** (`ra-men` → ラーメン, `ko-hi-` → コーヒー). **Truque 5: Atenção a `du` / `di` vs. `zu` / `ji`.** Quase toda palavra cotidiana com 'ji' e 'zu' usa `じ` (`ji`) e `ず` (`zu`); apenas compostos mais raros como つづく (続く, continuar) precisam de `du` (`tsuduku` → つづく). **Truque 6: Use `ti`/`tu` ou `chi`/`tsu`** — ambos funcionam em IMEs modernos, embora `shi`, `chi`, `tsu`, `fu`, `ji` sigam o romaji Hepburn padrão.",
            ],
          },
          {
            title: "A Armadilha do N Único Que Inventou Um Novo Dia da Semana",
            wrong: {
              literal: "Digitou `kinyoubi` → 'ki-nyo-u-bi' (não é um dia da semana real!).",
            },
            right: {
              en: "Vamos nos encontrar na sexta-feira. (Digite `kinnyoubi` → きんようび → 金曜日.)",
            },
            explanation:
              "Como `n` + `y` se funde em `にゃ・にゅ・にょ`, digitar um único `n` antes de `yo` transforma きんようび em きにょうび. Digitar `nn` trava o ん antes de o `y` começar.",
          },
          {
            title: "Resgate de IME ao Vivo Fora da Estação",
            location: "Praça Norte da Estação Kichijōji",
            lines: [
              {
                role: "encarando o celular",
                en: "Mika, não consigo digitar o っ pequeno de 'Ah!'",
                literal: "Mika-san, o 'tsu' pequeno de-'ah!' [sujeito] não-consigo-digitar!",
              },
              {
                en: "Quando não há nenhum caractere depois dele, digite 'xtsu' ou 'ltsu'.",
                literal: "Atrás caractere não-existe quando quanto-a, 'xtsu' ou 'ltsu' é [ênfase].",
              },
              {
                role: "digitando freneticamente",
                en: "Ah! Deu certo! E o ェ pequeno de 'café'?",
                literal: "Ah! Consegui! Então o 'e' pequeno de-'café' quanto-a?",
              },
              {
                en: "'kafe' já faz aparecer direto. E se você esquecer 'fe', 'huxe' também funciona.",
                literal:
                  "Com-'kafe' assim-mesmo aparece [ênfase]. Mas 'fe' [objeto] esquecer-se mesmo-'huxe' tudo-bem.",
              },
            ],
            punchline:
              "Leo envia para Mika uma mensagem de teste triunfante — あっ！カフェでコーヒー！ — usando todos os seis truques de IME em nove caracteres.",
          },
        ],
      },
      "choosing-kanji-and-punctuation": {
        heading: "Conversão de Kanji, Pontuação Japonesa e Hábitos de Largura Total",
        blocks: [
          {
            paragraphs: [
              "Quando você digita uma frase inteira antes de apertar Espaço — como `kyouhaiitenkidesu` — os IMEs japoneses modernos são inteligentes o bastante para converter a oração inteira de uma vez em `今日はいい天気です`. Melhor ainda: você pode ajustar as divisões dos blocos com Shift + setas Esquerda/Direita se o IME errar a separação, ou apertar **F7** em teclados de computador para transformar o texto sublinhado instantaneamente em katakana.",
              "Você também vai notar que a pontuação japonesa veste roupas um pouco diferentes da pontuação em português. Em vez de um pontinho `.`, as frases japonesas terminam com um círculo vazado nítido chamado kuten: **。**. Em vez de `,`, o japonês usa uma vírgula diagonal limpa chamada tōten: **、**. As aspas parecem cantoneiras organizadas — **「」** — e você as digita com as teclas normais `[` e `]` enquanto o IME japonês estiver ativo! E o melhor: você não precisa sair caçando esses símbolos, pois suas teclas normais `.` e `,` produzem `。` e `、` automaticamente.",
            ],
          },
          {
            title: "Pontuação Limpa e Conferência de Kanji",
            items: [
              {
                en: "Eu disse: 'Bom dia.'",
                literal: "'Bom dia.' [citação] disse.",
                note: "Use `[` e `]` para as aspas japonesas em cantoneira 「」.",
              },
              {
                en: "Deixei cair meus hashis na ponte.",
                literal: "No-topo da-ponte hashis [objeto] deixei-cair.",
                note: "Ambas as palavras são digitadas `hashi` — pressionar Espaço permite escolher 橋 (ponte) vs. 箸 (hashis) com clareza.",
              },
              {
                en: "Festa (usando o ィ pequeno via `ti` ou `thi`).",
                literal: "Pa-te-i- → Pa-ti- (festa).",
                note: "Digite `pa-ti-` ou `pa-thi-` para obter a combinação natural de katakana ティ em estrangeirismos modernos.",
              },
            ],
          },
          {
            title: "Nunca Aperte Enter às Cegas na Conversão de Kanji!",
            body: "Até falantes nativos de japonês têm uma palavra para erros hilários de IME: 誤変換 (ごへんかん, 'conversão errada'). Digitar `kaisha ni iku` e apertar Enter sem olhar pode transformar 会社 (empresa) em 感謝 (gratidão) ou 駅 (estação) em 液 (líquido). Uma olhadela de meio segundo antes de apertar Enter evita constrangimentos sem fim — e transforma cada mensagem de texto em revisão indolor de kanji.",
          },
        ],
      },
      "using-reading-aids-wisely": {
        heading: "Usando Furigana, Romaji e Dicionários com Sabedoria Sem Criar Muletas",
        blocks: [
          {
            paragraphs: [
              "Bem no topo desta página ficam os controles ao vivo de **Furigana** e **Romaji**. Botões de reprodução ao lado do texto em japonês permitem ouvir a pronúncia sempre que você precisar. Pense nesses recursos como rodinhas de apoio em uma bicicleta. No Primeiro Dia, o Romaji salva vidas. Ao final do Estágio 1, experimente deixar o Romaji **desligado** e o Furigana **ligado**. Seus olhos vão cambalear por cerca de quarenta e oito horas, e então algo mágico acontece: seu cérebro para de traduzir por letras latinas e começa a ler hiragana diretamente.",
              "Mais tarde, conforme avançar pelo Estágio 2 (N5), tente clicar para **desligar** o Furigana durante uma cena de diálogo, ler o máximo que conseguir e clicar para **ligar** novamente para se conferir. Combine isso com digitar suas próprias respostas em kana em vez de romaji, e você desenvolverá reflexos reais de leitura e escrita duas vezes mais rápido.",
            ],
          },
          {
            title: "Zero Conversões Erradas",
            location: "Caminhando pela rua comercial Sunroad",
            lines: [
              {
                role: "mostrando o celular para Mika",
                en: "Olhe! 'Estou na estação agora.' Eu escolhi direitinho 駅 (estação)!",
                literal: "Olhe-por-favor! 'Agora, na-estação existo.' Direitinho 'estação' escolhi!",
              },
              {
                en: "Muito bem! Não está mais 'no líquido', né?",
                literal: "Admirável! Não-mais 'no-líquido existo' não-é [né].",
              },
              {
                en: "É, ainda está meio cedo para eu virar um líquido.",
                literal: "Sim, líquido se-tornar coisa quanto-a, ainda cedo é porque.",
              },
            ],
            punchline:
              "Leo se aposenta oficialmente de mandar mensagens por acidente aos colegas de dentro de um béquer.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "entrada, digitação",
        note: "Digite `nyuuryoku` (atenção ao `u` duplo!).",
      },
      {
        meaning: "conversão (kana → kanji)",
        note: "誤変換 (ごへんかん) significa um erro engraçado de IME.",
      },
      {
        meaning: "estação de trem",
        note: "Homófono de 液 (líquido) — confira antes de apertar Enter!",
      },
      { meaning: "sexta-feira", note: "Digite `kinnyoubi` com `n` duplo." },
      { meaning: "digitar, bater", note: "キーボードを打つ (digitar em um teclado)." },
      { meaning: "caractere, letra", note: "Usado tanto para kana e kanji quanto para letras." },
      { meaning: "café (cafeteria)", note: "Digite `kafe` direto para o ェ pequeno." },
      {
        meaning: "tudo bem, sem problema",
        note: "Digite `daijoubu` — uma das palavras mais úteis do japonês.",
      },
    ],
    miniChecks: {
      "l5-q1": {
        prompt:
          "O que você deve digitar em um IME de Romaji para obter きんようび (金曜日, sexta-feira) sem digitar きにょうび por acidente?",
        choices: ["kinyoubi", "kinnyoubi", "kixnyoubi", "kimyoubi"],
        explanation:
          "Antes de uma vogal ou de `y`, um único `n` se funde em `な・に・ぬ・ね・の` ou `にゃ・にゅ・にょ`. Digitar `nn` (`kinnyoubi`) trava o ん silábico com perfeição.",
      },
      "l5-q2": {
        prompt:
          "Como você digita um っ pequeno sozinho (como em あっ！) quando não há nenhuma consoante logo depois dele?",
        choices: [
          "Pressione Shift + T",
          "Digite `tsu` duas vezes",
          "Digite `xtsu` ou `ltsu`",
          "Pressione a tecla de hífen `-`",
        ],
        explanation:
          "Colocar `x` ou `l` antes de um kana produz sua versão pequena: `xtsu` / `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
      },
      "l5-q3": {
        prompt: "Quais teclas produzem as três partículas gramaticais は, へ e を em um IME de Romaji?",
        choices: ["`wa`, `e` e `o`", "`ha`, `he` e `wo`", "`wa`, `he` e `o`", "`ha`, `e` e `wo`"],
        explanation:
          "Mesmo sendo pronunciadas wa, e e o como partículas, você sempre as digita pela identidade de kana: `ha` → は, `he` → へ e `wo` → を.",
      },
      "l5-q4": {
        prompt: "Como você digita a barra de vogal longa do katakana ー (como em コーヒー ou ラーメン)?",
        choices: [
          "Pressione a tecla de hífen/menos `-`",
          "Pressione a tecla de sublinhado `_`",
          "Digite `oo` três vezes",
          "Pressione Tab",
        ],
        explanation:
          "A tecla de hífen `-` insere a barra de vogal longa do katakana ー (`ko-hi-` → コーヒー, `ra-men` → ラーメン).",
      },
    },
    takeaway:
      "Com `nn`, consoantes duplicadas, `xtsu`, `wo`, `-` e uma olhadela rápida no kanji antes do Enter, você consegue digitar japonês com limpeza em qualquer aparelho. A seguir: entrando na vida social real com cumprimentos japoneses, apresentações pessoais e as regras não ditas de 〜さん.",
    practiceTools: [
      {
        action: "Pratique digitação Romaji → Kana",
        reason: "Mude a direção para Romaji → Hiragana ou Katakana e pratique digitação com sons especiais ativados.",
      },
      {
        action: "Teste a busca em romaji no dicionário",
        reason:
          "Digite romaji direto na caixa de busca do Kotoba — ele converte automaticamente para kana enquanto você digita.",
      },
      {
        action: "Jogue uma rodada de corrente de palavras",
        reason:
          "Teste seus reflexos de digitação em japonês em uma rodada divertida de Shiritori usando a entrada embutida de romaji para kana.",
      },
    ],
  },
};
