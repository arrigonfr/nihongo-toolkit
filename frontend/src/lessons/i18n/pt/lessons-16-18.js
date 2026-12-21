// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 16–18:
 * - asking-the-right-question
 * - anyone-anything-nowhere
 * - clocks-calendars-time
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_16_18 = {
  "asking-the-right-question": {
    status: "draft",
    hook: {
      setting: "18h42 · Sob o toldo da Saída Norte da Estação Kichijōji, sob uma garoa fina",
      text: "Kenji-san rabiscou o nome de um lendário café de jazz no subsolo em um guardanapo de papel, desenhou um mapa que lembra muito um polvo confuso e disse a Leo: 'É só perguntar para alguém na estação se você se perder!' Cinco minutos depois, Leo está diante de um atendente simpático da estação tentando perguntar *como* chegar lá — e acaba perguntando *por que* o café de jazz existe. O atendente faz uma pausa pensativa, como se estivesse refletindo sobre as origens filosóficas do saxofone ao vivo no oeste de Tóquio, antes de oferecer as direções com gentileza mesmo assim. Conhecer as palavras interrogativas essenciais — especialmente a diferença sutil entre どう, どんな, どうして e どうやって — é o que separa chegar seco ao jantar de iniciar uma palestra improvisada debaixo de chuva.",
    },
    sections: {
      "core-question-words": {
        heading: "O Kit Básico de Perguntas do Dia a Dia: 何・だれ・どこ・いつ・いくら",
        blocks: [
          {
            paragraphs: [
              "Um dos presentes mais generosos do japonês para quem está aprendendo é que **as palavras interrogativas permanecem exatamente na mesma posição em que entraria a resposta**. O português e o inglês costumam puxar a palavra interrogativa para o início da frase e rearranjar os verbos ('Onde você comprou isso?'). O japonês se recusa a brincar de dança das cadeiras: pegue uma afirmação normal, coloque a palavra interrogativa exatamente no lugar da informação que falta e acrescente **か** no final.",
              "Veja como isso fica limpo: `駅はあそこです` ('A estação é ali') vira `駅はどこですか` ('Onde é a estação?'). `これは五百円です` ('Isto custa 500 ienes') vira `これはいくらですか` ('Quanto custa isto?'). Suas cinco âncoras do dia a dia são **何 (なん / なに)** (o quê), **だれ** (quem — forma educada: **どなた**), **どこ** (onde), **いつ** (quando) e **いくら** (quanto custa).",
              "Dica rápida de pronúncia para **何**: use **なん** antes de `です`, `の`, contadores (`何時`, `何人`, `何円`) e sons de `t/d/n` (`何ですか` — O que é isto?). Use **なに** antes de `を`, `が` e da maioria dos verbos (`何を食べますか` — O que você vai comer?). Essa única checagem de ritmo acerta 95% das vezes.",
            ],
          },
          {
            title: "As Palavras Interrogativas Ficam na Posição da Resposta",
            items: [
              {
                en: "Com licença, o que é isto?",
                literal: "Com-licença, isto quanto-a o-quê é-?",
                note: "Antes de です, 何 é sempre lido なん.",
              },
              {
                en: "Quem é aquela pessoa ali?",
                literal: "Aquela pessoa quanto-a quem é-?",
                note: "Use どなたですか para demonstrar ainda mais educação com desconhecidos ou chefes.",
              },
              {
                en: "Quando é a festa?",
                literal: "Festa quanto-a quando é-?",
              },
              {
                en: "Quanto custa este guarda-chuva?",
                literal: "Este guarda-chuva quanto-a quanto-custa é-?",
              },
            ],
          },
        ],
      },
      "dou-donna-doushite-douyatte": {
        heading: "Os Quatro Irmãos de どう: どう, どんな, どうして e どうやって",
        blocks: [
          {
            paragraphs: [
              "Aqui é onde iniciantes quase sempre enrolam a língua — porque quatro palavras interrogativas essenciais do N5 começam com **`どう`**, mas cada uma faz uma pergunta completamente diferente. Separe-as com clareza uma única vez e elas nunca mais vão se misturar.",
              "1. **`どう` (como? / o que acha?)**: Pergunta por uma impressão, estado ou opinião. `日本はどうですか` ('Como é o Japão?'), `新しい仕事はどうですか` ('Como está o trabalho novo?'). Note que ela *não* vem diretamente antes de um substantivo.",
              "2. **`どんな + [Substantivo]` (que tipo de [Substantivo]?)**: Sempre abraça um substantivo logo em seguida! `どんな音楽が好きですか` ('De que tipo de música você gosta?'), `どんな店ですか` ('Que tipo de loja é?'). Sempre que em português dissermos 'que tipo de ___', vá direto em `どんな`.",
              "3. **`どうして` (por quê?)**: Pergunta por um motivo (`なぜ` é um pouco mais formal; `なんで` é casual). `どうして遅れましたか` ('Por que você se atrasou?'). Responda com `〜から` ('porque ~').",
              "4. **`どうやって` (como / de que maneira?)**: Literalmente 'fazendo como?' — pergunta pelos *passos, método ou caminho* para realizar uma ação. `駅までどうやって行きますか` ('Como se chega até a estação?'), `これはどうやって食べますか` ('Como se come isto?'). Essa era exatamente a palavra de que Leo precisava na chuva!",
            ],
          },
          {
            title: "Não Use どう Sozinho para Perguntar 'Como Faço X?'",
            wrong: {
              literal: "Como-impressão você escreve este kanji? (soa pouco natural para método).",
            },
            right: {
              en: "Como (de que maneira) se escreve este kanji?",
            },
            explanation:
              "Use どう para impressões ou opiniões (味はどうですか — Como está o sabor?). Sempre que quiser instruções, passos ou direções para uma ação, use どうやって (por qual meio).",
          },
          {
            title: "Se Localizando em Kichijōji na Garoa",
            location: "Estação Kichijōji · Balcão de Informações da Saída Norte",
            lines: [
              {
                speaker: "Leo",
                en: "Com licença. Onde fica o café chamado 'Blue Note'?",
              },
              {
                speaker: "Atendente",
                en: "Ah, fica perto da Sunroad. É um lugar muito bom.",
              },
              {
                speaker: "Leo",
                en: "Como eu chego lá daqui?",
              },
              {
                speaker: "Atendente",
                en: "Siga reto por esta rua e vire à direita na segunda esquina. Dá cerca de três minutos.",
              },
            ],
            punchline:
              "Nenhum desvio filosófico necessário — apenas três minutos em linha reta até uma cabine de jazz quentinha e seca.",
          },
        ],
      },
      "wa-dou-desu-ka": {
        heading: "Sugestões Amigáveis e Opiniões: 〜はどうですか",
        blocks: [
          {
            paragraphs: [
              "Assim que você domina `どう`, ganha de graça uma das expressões mais amigáveis e versáteis da conversação em japonês: **`[Substantivo] はどうですか`** ('Que tal [Substantivo]?' / 'Como está [Substantivo]?'). Dependendo do contexto, ela cumpre com naturalidade duas funções sociais completamente diferentes.",
              "Função nº 1: **pedir a opinião de alguém** sobre algo que a pessoa já experimentou: `そのコーヒーはどうですか` ('Como está esse café?'). Função nº 2: **fazer uma sugestão calorosa e sem pressão**: `土曜日はどうですか` ('Que tal sábado?'), `ラーメンはどうですか` ('Que tal um lámen?'). Repare como isso soa suave em comparação a um 'Vamos!' direto — você abre a porta e deixa a outra pessoa entrar com conforto.",
              "E quando alguém pergunta **`どうして`** ('Por quê?')? Seu marcador de resposta padrão é **`〜からです`** ('porque ~'), colocado no final do motivo: `どうして遅れましたか` ('Por que você se atrasou?') → `電車が遅れたからです` ('Porque o trem atrasou'), ou, ainda mais simples no N5, `安いですから` ('Porque é barato'). Enquanto isso, se você ouvir **`なぜ`** em um noticiário ou **`なんで`** da boca da Mika tomando café, nem pisque — são apenas as versões formal e casual da mesma pergunta 'por quê?'.",
              "No atendimento educado — como Kenji-san oferecendo mais uma xícara no Kissaten Kohaku — você vai ouvir com frequência a irmã mais polida **`いかがですか`** (`もう一杯いかがですか` — 'Gostaria de mais uma xícara?'). Da mesma forma, `だれ` sobe para `どなた` e `どこ` sobe para `どちら`. Você não precisa produzir japonês formal de atendimento no N5, mas reconhecer `いかが`, `どなた` e `どちら` como parentes educados de `どう`, `だれ` e `どこ` faz restaurantes, hotéis e balcões de estação parecerem acolhedores em vez de intimidadores.",
            ],
          },
          {
            title: "Usando 〜はどうですか para Opiniões e Sugestões",
            items: [
              {
                en: "Como é a vida no Japão?",
                literal: "Do-Japão vida quanto-a como é-?",
                note: "Pedindo uma impressão ou opinião.",
              },
              {
                en: "Que tal um filme amanhã?",
                literal: "Amanhã, filme quanto-a como é-?",
                note: "Fazendo uma sugestão casual e amigável.",
              },
              {
                en: "De que tipo de filmes você gosta?",
                literal: "Que-tipo-de filme (sujeito) agradável é-?",
              },
              {
                en: "Por que aquela loja é popular?",
                literal: "Por-quê aquela loja (sujeito) popular é-?",
              },
            ],
          },
          {
            title: "Fique de Olho na Partícula Quando a Palavra Interrogativa é Sujeito!",
            body: "Quando uma palavra interrogativa como だれ ou 何 é o *sujeito* de uma frase, ela leva **が**, nunca **は**: `だれが来ましたか` ('Quem veio?'), `何が一番おいしいですか` ('O que é o mais gostoso?'). Você não pode marcar um mistério desconhecido como um tópico já conhecido!",
          },
        ],
      },
      "putting-questions-together": {
        heading: "Dentro do Café de Jazz: Perguntando com Naturalidade",
        blocks: [
          {
            paragraphs: [
              "Repare como conversas reais entrelaçam essas palavras interrogativas sem esforço. Em vez de disparar frases rígidas de livro didático, falantes de japonês usam `どんな` para mostrar curiosidade genuína, `どうして` para puxar uma história, `どうやって` para aprender dicas práticas e `〜はどうですか` para manter o passeio fluindo.",
              "Ouça Leo e Mika se acomodando em uma mesa no café de jazz do subsolo — secos, aquecidos e finalmente fazendo exatamente as perguntas que queriam fazer.",
            ],
          },
          {
            title: "Sapatos Secos e Discos de Vinil",
            location: "Café de Jazz no Subsolo · Kichijōji",
            lines: [
              {
                speaker: "Mika",
                en: "Uau, que clima ótimo! Que tipo de música toca aqui?",
              },
              {
                speaker: "Leo",
                en: "Segundo o Kenji-san, jazz antigo. Ei, por que será que o Kenji-san conhece este lugar?",
              },
              {
                speaker: "Mika",
                en: "Parece que ele trabalhou meio período aqui antigamente! Ei, que tal um cheesecake?",
              },
              {
                speaker: "Leo",
                en: "Boa ideia! Ah, como se faz o pedido aqui? Máquina de tíquetes?",
              },
              {
                speaker: "Mika",
                en: "Não, é só levantar a mão na mesa e dizer 'sumimasen' que está ótimo.",
              },
            ],
            punchline:
              "Leo levantou a mão, disse 'sumimasen' com entonação nítida e pediu duas fatias de cheesecake sem um único desvio existencial.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "o quê",
        note: "なん antes de です/の/contadores; なに antes de を/が/verbos",
      },
      {
        meaning: "quem (comum / educado)",
        note: "Leva が (não は) ao perguntar quem fez uma ação",
      },
      {
        meaning: "quando",
        note: "Não leva に (diga いつ来ますか, não いつに来ますか)",
      },
      {
        meaning: "quanto (preço)",
        note: "これはいくらですか = Quanto custa isto?",
      },
      {
        meaning: "como, o que acha",
        note: "Equivalente educado em atendimento: いかが",
      },
      {
        meaning: "que tipo de [substantivo]",
        note: "Deve sempre vir seguido diretamente por um substantivo",
      },
      {
        meaning: "por quê",
        note: "Formal: なぜ; casual: なんで",
      },
      {
        meaning: "como, de que maneira / caminho",
        note: "Usado antes de verbos para pedir passos ou direções",
      },
      {
        meaning: "Que tal ~? / Como está ~?",
        note: "Usado tanto para opiniões quanto para sugestões educadas",
      },
      {
        meaning: "rua, estrada, caminho",
        note: "この道をまっすぐ = reto por esta rua",
      },
    ],
    miniChecks: {
      "l16-check-donna": {
        prompt:
          "Você quer perguntar 'De que tipo de comida você gosta?' Qual palavra preenche a lacuna: ___ 食べ物が好きですか。",
        choices: ["どう", "どんな", "どうして", "どうやって"],
        explanation:
          "Como um substantivo (食べ物) vem logo em seguida e você está perguntando 'que tipo de', precisa usar どんな.",
      },
      "l16-check-douyatte": {
        prompt:
          "Você está segurando um petisco japonês desconhecido e quer perguntar 'Como se come isto?' Qual opção está correta?",
        choices: [
          "これはどう食べますか。",
          "これはどんな食べますか。",
          "これはどうやって食べますか。",
          "これはどうして食べますか。",
        ],
        explanation: "Pedir o método ou as instruções para realizar uma ação usa sempre どうやって.",
      },
      "l16-check-darega": {
        prompt: "Como se pergunta 'Quem comeu o cheesecake?'",
        choices: [
          "だれはチーズケーキを食べましたか。",
          "だれがチーズケーキを食べましたか。",
          "だれをチーズケーキを食べましたか。",
          "どなたはチーズケーキを食べましたか。",
        ],
        explanation:
          "Palavras interrogativas funcionando como sujeito levam が (holofote), nunca は: だれが食べましたか。",
      },
      "l16-check-wadoudesuka": {
        prompt: "Qual frase sugere educadamente comer lámen depois da aula?",
        choices: [
          "授業の後、ラーメンはどうですか。",
          "授業の後、ラーメンはどうしてですか。",
          "授業の後、ラーメンはいつですか。",
          "授業の後、ラーメンはいくらですか。",
        ],
        explanation:
          "[Substantivo] はどうですか é a forma padrão e amigável de sugerir uma atividade ou comida ('Que tal lámen?').",
      },
    },
    takeaway:
      "As palavras interrogativas japonesas ficam exatamente na posição da resposta — sem malabarismos de ordem das palavras. Mantenha os quatro irmãos de どう bem separados: どう para impressões e sugestões (〜はどうですか), どんな + substantivo para 'que tipo de', どうして para 'por quê' e どうやって para 'de que maneira/caminho'. E lembre-se: palavras interrogativas como sujeito levam sempre が, nunca は.",
    practiceTools: [
      {
        action: "Analise frases interrogativas",
        reason:
          "Cole perguntas reais em japonês para ver como palavras interrogativas e partículas se encaixam com clareza.",
      },
      {
        action: "Revise palavras interrogativas do N5",
        reason: "Treine interrogativos essenciais e substantivos do dia a dia até ficarem automáticos.",
      },
    ],
  },

  "anyone-anything-nowhere": {
    status: "draft",
    hook: {
      setting: "17h55 · Galeria Comercial Sunroad, Kichijōji — bem na hora em que as lanternas da noite se acendem",
      text: "Leo dá tapinhas nos bolsos do casaco uma vez, duas vezes e, em seguida, com um pânico teatral crescente: sua luva esquerda de lã sumiu. Em algum lugar entre o sebo e a barraca de croquetes, ela desapareceu no movimento do entardecer da Galeria Sunroad. 'Será que *alguém* pegou?', ele se pergunta em voz alta. 'Será que está em *algum lugar* perto do banco? *Ninguém* viu uma luva verde gigante?' O português e o inglês obrigam você a memorizar famílias inteiras de palavras separadas — alguém, ninguém, algo, nada, em lugar nenhum. O japonês, sempre o engenheiro minimalista, simplesmente encaixa duas pecinhas de montar nas palavras interrogativas que você já aprendeu na Lição 16: **か** e **も**.",
    },
    sections: {
      "question-plus-ka": {
        heading: "Encaixe か: Alguém, Algo, Algum Lugar, Algum Dia",
        blocks: [
          {
            paragraphs: [
              "Pense na partícula **か** como um pequeno dar de ombros de incerteza — 'não tenho certeza de qual exatamente, *algum* ~'. Cole **か** em qualquer palavra interrogativa básica e você cria na hora um pronome indefinido sem memorizar uma única raiz nova de vocabulário:",
              "• **だれ + か → だれか** (alguém)\n• **なに + か → なにか** (algo / alguma coisa)\n• **どこ + か → どこか** (algum lugar)\n• **いつ + か → いつか** (algum dia / uma hora dessas)",
              "Em frases afirmativas, essas formas funcionam naturalmente como 'algum/alguém/algo' (`だれか来ました` — Alguém veio; `いつか京都に行きたいです` — Quero ir a Quioto algum dia). Em perguntas, mantêm esse mesmo sentido aberto (`なにか飲みますか` — Vai beber alguma coisa? `だれかいますか` — Tem alguém aí?). Por isso o japonês não precisa de palavras diferentes para afirmações e perguntas — o contexto e o ponto de interrogação dão conta de tudo com clareza.",
              "Aqui vai um hábito de partícula bem prático para notar desde cedo: quando **だれか** ou **なにか** é seguido por `を` ou `が`, o japonês do dia a dia (tanto casual quanto educado) costuma omitir o `を` ou o `が` (`なにか食べましたか` soa muito mais natural do que `なにかを食べましたか`). Já outras partículas como `に`, `へ`, `と` ou `で` continuam logo depois de `か`: `どこかに行きましたか` ('Você foi a algum lugar?') ou `だれかと話しました` ('Conversei com alguém').",
            ],
          },
          {
            title: "Palavra Interrogativa + か (Alguém / Algo / Algum Lugar)",
            items: [
              {
                en: "Ninguém viu uma luva? / Alguém não viu uma luva?",
                literal: "Alguém luva (objeto) não-viu-?",
                note: "が depois de だれか costuma ser omitido na fala natural.",
              },
              {
                en: "Vamos beber alguma coisa quente.",
                literal: "Algo coisa-quente (objeto) vamos-beber.",
                note: "Repare em 何か + adjetivo + もの ('algo quente') — super útil!",
              },
              {
                en: "Você vai a algum lugar neste fim de semana?",
                literal: "Fim-de-semana, algum-lugar-para vai-?",
                note: "A partícula de direção に fica logo depois de どこか.",
              },
              {
                en: "Quero experimentar ir a Hokkaido algum dia.",
                literal: "Algum-dia Hokkaido-para ir-e-experimentar-quero.",
              },
            ],
          },
        ],
      },
      "question-plus-mo-negative": {
        heading: "Encaixe も + Negativa: Ninguém, Nada, Lugar Nenhum",
        blocks: [
          {
            paragraphs: [
              "Agora troque **か** por **も** e combine a frase com um **verbo negativo** (`〜ません` / `〜ない`). De repente, você dominou a negação total: ninguém, nada, lugar nenhum!",
              "• **だれ + も + negativa → だれも〜ません** (ninguém)\n• **なに + も + negativa → なにも〜ません** (nada)\n• **どこ + にも + negativa → どこにも〜ません** (a/em lugar nenhum)",
              "Por que o japonês combina `だれも` com um verbo negativo? Porque o japonês não tem uma palavra isolada que signifique 'ninguém' por si só — ele diz literalmente 'nem mesmo quem → não existe' (`だれもいません`). Se você esquecer a terminação negativa no verbo, a frase quebra! Sempre confira o final da frase ao usar `だれも`, `なにも` ou `どこにも`: o verbo no final *precisa* estar na negativa.",
              "E atenção para uma exceção sutil: **`いつも`** *não* significa 'nunca'! Significa **sempre** (e costuma acompanhar verbos afirmativos, como em `いつもコーヒーを飲みます` — 'Eu sempre bebo café'). Vamos conhecer `いつも` e toda a turma da frequência na Lição 19.",
            ],
          },
          {
            title: "Palavra Interrogativa + も + Verbo Negativo",
            items: [
              {
                en: "Não havia ninguém no quarto.",
                literal: "Quarto-em alguém-mesmo não-existia.",
                note: "Repare que が desaparece completamente antes de も.",
              },
              {
                en: "Não comi nada hoje de manhã.",
                literal: "Hoje-de-manhã, algo-mesmo não-comi.",
                note: "Repare que を desaparece completamente antes de も.",
              },
              {
                en: "Não fui a lugar nenhum no domingo.",
                literal: "Domingo quanto-a, algum-lugar-para-mesmo não-fui.",
                note: "Olhe de perto: に desliza para *entre* どこ e も → どこにも!",
              },
              {
                en: "Não conversei com ninguém.",
                literal: "Alguém-com-mesmo não-conversei.",
                note: "と também desliza para *entre* だれ e も → だれとも!",
              },
            ],
          },
        ],
      },
      "particle-sandwich-rule": {
        heading: "A Regra do Sanduíche de Partículas: どこかに vs. どこにも",
        blocks: [
          {
            paragraphs: [
              "Faça uma pausa e admire essa pequena diferença traiçoeira que você acabou de ver — porque ela derruba quase todo estudante uma vez, mas, assim que você enxerga a lógica, ela gruda para sempre.",
              "Com **`か`**, a partícula vai **POR FORA** (depois de `か`): **`どこかに`** (para algum lugar), **`だれかと`** (com alguém), **`どこかで`** (em algum lugar). Pense em `どこか` como um substantivo colado ('algum lugar') que recebe uma partícula normal no final.",
              "Com **`も`**, a partícula vai **POR DENTRO** (no meio, *antes* de `も`): **`どこにも`** (a/em lugar nenhum), **`だれとも`** (com ninguém), **`どこでも`** (em qualquer lugar). Enquanto isso, `は`, `が` e `を` são tímidas — sempre que `も` aparece, `は`, `が` e `を` saem de cena e desaparecem completamente (`なにも食べない`, nunca `なにをも食べない`!).",
              "Um bônus divertido antes de voltarmos para a luva desaparecida de Leo: o que acontece quando você coloca **`でも`** depois de uma palavra interrogativa com um verbo **afirmativo**? Você consegue 'qualquer pessoa / qualquer coisa / qualquer lugar!' (`だれでも` — qualquer pessoa; `なんでも` — qualquer coisa; `どこでも` — qualquer lugar). Quando Mika pergunta 'Onde você quer comer?' e Leo dá de ombros dizendo `どこでもいいよ` ('Qualquer lugar está ótimo!'), ele está usando `どこ + でも`. Você pode até usar `いつでも` ('a qualquer hora!') ao convidar um amigo para passar no Kissaten Kohaku quando quiser.",
              "Melhor ainda: as pecinhas `か` e `も` também se encaixam em **`どれ`** ('qual dentre 3 ou mais') e **`どちら`** ('qual dentre 2'). **`どれか`** significa 'um deles (qualquer um)', enquanto **`どれも`** significa 'todos eles / cada um deles' (`どれもおいしいです` — 'Todos eles são deliciosos!'). Da mesma forma, **`どちらか`** significa 'um dos dois' e **`どちらも`** significa 'ambos / os dois' (`コーヒーも紅茶も、どちらも好きです` — 'Café e chá preto, gosto dos dois!'). Repare que, com um verbo *afirmativo*, `どれも` e `どちらも` viram inclusividade calorosa ('todos' / 'ambos') em vez de negação!",
              "Por fim, guarde no bolso um dos padrões mais naturais do N5: **`何か + [Adjetivo] + もの`** ('algo [adjetivo]') e **`どこか + [Adjetivo] + 所`** ('algum lugar [adjetivo]'). Em vez de traduzir palavra por palavra, o japonês encaixa o adjetivo bem entre `何か` e `もの` (`何か冷たいもの` — 'algo gelado'; `何か甘いもの` — 'algo doce') ou entre `どこか` e `所` (`どこか静かな所` — 'algum lugar tranquilo'). Assim que você começar a usar `何か温かいものを飲みたいです` ('Quero beber algo quente'), seu japonês do dia a dia sobe imediatamente de nível em naturalidade.",
            ],
          },
          {
            title: "Não Coloque に Depois de も (e Não Mantenha を Antes de も)",
            wrong: {
              literal: "Partícula に presa fora de も, e を batendo de frente com も.",
            },
            right: {
              en: "Não fui a lugar nenhum. Não comi nada.",
            },
            explanation:
              "Com か, as partículas vão depois (どこかに). Com も, partículas como に, へ, で e と vão *antes* de も (どこにも, だれとも), enquanto は, が e を desaparecem completamente (何も食べませんでした).",
          },
          {
            title: "A Cola de Bolso Fácil",
            body: "• **か (algum/alguém/algo)**: だれか・なにか・どこか → as partículas vão **depois** (`どこかに`, `だれかと`)\n• **も + negativa (ninguém/nada/nenhum)**: だれも・なにも・どこにも → `に/で/と` entram **por dentro** (`どこにも`, `だれとも`); `が/を` somem\n• **でも + afirmativa (qualquer um)**: だれでも・なんでも・どこでも (`なんでもいいです` = Qualquer coisa está ótima!)",
          },
          {
            title: "Upgrades Indefinidos do Dia a Dia: どちらも, どれも e 何か + Adjetivo + もの",
            items: [
              {
                en: "Gosto tanto de café quanto de chá preto.",
                literal: "Café-também chá-preto-também, ambos agradável é.",
                note: "どちらも + verbo afirmativo significa 'ambos'; com verbo negativo, significa 'nenhum dos dois'.",
              },
              {
                en: "Todos os bolos desta loja são deliciosos.",
                literal: "Desta loja bolos quanto-a, cada-um delicioso é.",
                note: "どれも + verbo afirmativo significa 'todos eles / cada um deles'.",
              },
              {
                en: "Vamos conversar em algum lugar tranquilo.",
                literal: "Algum-lugar tranquilo lugar-em vamos-conversar.",
                note: "どこか + [Adjetivo] + 所 ('algum lugar [adjetivo]') é ouro puro na conversação.",
              },
              {
                en: "Passe aqui para nos visitar a qualquer hora, viu!",
                literal: "Qualquer-hora passear-para venha-por-favor-né.",
              },
            ],
          },
        ],
      },
      "great-glove-rescue": {
        heading: "A Grande Investigação da Luva na Sunroad",
        blocks: [
          {
            paragraphs: [
              "De volta à Galeria Sunroad, Leo e Mika refazem os passos passando pelo sebo, pela barraca de croquetes e, por fim, pelo pequeno posto policial (*kōban*) na entrada norte. Observe como `だれか`, `なにか`, `どこか`, `なにも`, `だれも` e `どこにも` vão e voltam naturalmente em um diálogo real — transformando uma busca tensa por um objeto perdido em japonês cotidiano e leve.",
              "Preste atenção especial em como Mika combina palavras indefinidas com terminações casuais que suavizam a frase (`かも` para 'talvez', `かな` para 'será que'). Mesmo quando você não tem certeza da resposta exata, encaixar `か` ou `も` em uma palavra interrogativa permite continuar falando com fluidez sem parar para traduzir mentalmente.",
            ],
          },
          {
            title: "O Caso da Luva Verde Desaparecida",
            location: "Galeria Sunroad · Perto do Kōban Norte de Kichijōji",
            lines: [
              {
                speaker: "Leo",
                en: "Que estranho… não tem nada dentro do meu bolso.",
              },
              {
                speaker: "Mika",
                en: "Talvez você tenha deixado cair alguma coisa perto da livraria. Será que alguém pegou?",
              },
              {
                speaker: "Leo",
                en: "Eu voltei agora há pouco, mas não tinha nada em cima do banco e não havia ninguém lá.",
              },
              {
                speaker: "Mika",
                en: "Então vamos perguntar no posto policial! O sistema de achados e perdidos do Japão é incrível.",
              },
            ],
            punchline:
              "Dois minutos depois, o policial trouxe a luva verde de lã — dobradinha dentro de um saquinho transparente — antes mesmo de Leo terminar de descrevê-la.",
          },
          {
            title: "Jantar de Comemoração (Zero Indecisão)",
            location: "Lado de Fora da Galeria Sunroad · Brisa Morna da Noite",
            lines: [
              {
                speaker: "Leo",
                en: "Ainda bem que a luva apareceu! Como agradecimento, eu pago alguma coisa para você. Aonde você quer ir?",
              },
              {
                speaker: "Mika",
                en: "Hum, hoje qualquer lugar está ótimo! Estamos na época em que qualquer coisa quente fica deliciosa.",
              },
              {
                speaker: "Leo",
                en: "Então vamos entrar em alguma casa de lámen por aqui perto!",
              },
            ],
            punchline:
              "As duas luvas ficaram fechadas com zíper dentro do bolso do casaco de Leo durante toda a refeição.",
          },
        ],
      },
    },
    vocabulary: [
      { meaning: "alguém", note: "だれ + か" },
      { meaning: "algo, alguma coisa", note: "なに + か" },
      {
        meaning: "algum lugar",
        note: "As partículas vêm depois de か: どこかに",
      },
      { meaning: "algum dia, uma hora dessas", note: "いつ + か" },
      {
        meaning: "ninguém",
        note: "Exige um verbo negativo no final",
      },
      {
        meaning: "nada",
        note: "Elimina を/が; exige um verbo negativo",
      },
      {
        meaning: "a/em lugar nenhum",
        note: "A partícula に entra antes de も",
      },
      {
        meaning: "qualquer coisa / qualquer lugar",
        note: "Combina com verbos afirmativos: 何でもいいよ",
      },
      { meaning: "luvas", note: "Literalmente 'bolsas de mão' (手 + 袋)" },
      {
        meaning: "posto policial de bairro",
        note: "Famoso no Japão por dar direções e cuidar de achados e perdidos",
      },
    ],
    miniChecks: {
      "l17-check-nanimo": {
        prompt: "Como se diz 'Não comprei nada na loja'?",
        choices: [
          "店で何か買いませんでした。",
          "店で何も買いませんでした。",
          "店で何もを買いました。",
          "店で何でも買いませんでした。",
        ],
        explanation: "A negação total ('nada') usa 何も + verbo negativo, e を desaparece antes de も.",
      },
      "l17-check-dokonimo": {
        prompt: "Qual posicionamento de partícula está correto para 'Não fui a lugar nenhum ontem'?",
        choices: [
          "昨日、どこもに行きませんでした。",
          "昨日、どこかにいきませんでした。",
          "昨日、どこにも行きませんでした。",
          "昨日、どこにも行きました。",
        ],
        explanation:
          "Com も, a partícula に vai *entre* どこ e も (どこにも), e o verbo precisa estar na negativa (行きませんでした).",
      },
      "l17-check-nanika": {
        prompt: "Como você pergunta a um amigo 'Você quer comer alguma coisa?'",
        choices: ["何か食べたいですか。", "何も食べたいですか。", "何を食べたいですか。", "どこにも食べたいですか。"],
        explanation:
          "何か significa 'algo / alguma coisa' em perguntas e afirmações (を costuma ser omitido após 何か).",
      },
      "l17-check-nandemo": {
        prompt:
          "Seu amigo pergunta o que você quer almoçar e você realmente não faz questão. Qual é a resposta natural?",
        choices: ["何もいいです。", "何でもいいです。", "だれもいいです。", "どこにもいいです。"],
        explanation:
          "何でも + verbo afirmativo significa 'qualquer coisa' — 何でもいいです ('Qualquer coisa está ótima!').",
      },
    },
    takeaway:
      "Encaixe か em uma palavra interrogativa para 'alguém/algo/algum lugar' (だれか, 何か, どこか, いつか), encaixe も + verbo negativo para 'ninguém/nada/lugar nenhum' (だれも, 何も, どこにも) e encaixe でも + verbo afirmativo para 'qualquer um/coisa/lugar' (何でもいい). Só lembre da regra do sanduíche: as partículas ficam *depois* de か (どこかに), mas *dentro*, antes de も (どこにも), enquanto が e を somem antes de も.",
    practiceTools: [
      {
        action: "Observe partículas indefinidas em contexto",
        reason: "Veja como どこかに e どこにも são analisados com clareza dentro de frases completas em japonês.",
      },
      {
        action: "Explore substantivos e compostos do dia a dia",
        reason: "Consulte vocabulário de roupas, achados e perdidos e fim de semana com leituras e exemplos.",
      },
    ],
  },

  "clocks-calendars-time": {
    status: "draft",
    hook: {
      setting:
        "15h47 · Do lado de fora da famosa coluna do relógio da Estação Kichijōji, encarando uma mensagem de Mika no celular",
      text: "A mensagem de Mika parecia inofensiva: 'Vamos nos encontrar para comer lámen no dia 4 de abril às 16h, logo depois que eu terminar minha consulta de 40 minutos no dentista!' Leo abriu a boca para ler em voz alta como treino — e tropeçou na hora em quatro maneiras completamente diferentes de o japonês pronunciar o único dígito 4. Por que 4 horas é *yoji* em vez de *yonji*, abril é *shigatsu*, o dia 4 do mês é *yokka* e 40 minutos é *yonjuppun*? Bem-vindo às horas e aos calendários em japonês: um sistema maravilhosamente lógico, com apenas peculiaridades sonoras históricas suficientes para manter os viajantes humildes — e, assim que você identifica o punhado de irregulares, consegue marcar jantares, pegar trens expressos e ler qualquer placa de loja em Tóquio sem nunca aparecer na terça-feira errada.",
    },
    sections: {
      "telling-time-ji-fun": {
        heading: "Dizendo as Horas: 〜時, 〜分 e as Três Horas Suspeitas",
        blocks: [
          {
            paragraphs: [
              "Comece pela boa notícia: dizer as horas em japonês é quase sempre encaixe direto. Pegue um número de 1 a 12, adicione **`時 (じ)`** para a hora e **`分 (ふん / ぷん)`** para os minutos. Precisa de 'e meia'? Basta colocar **`半 (はん)`** logo depois da hora: `三時半` (*sanjihan* — 3h30). Quer especificar manhã ou tarde? Coloque **`午前 (ごぜん)`** (manhã) ou **`午後 (ごご)`** (tarde/noite) *antes* da hora (`午後四時` = 16h / 4 horas da tarde).",
              "Agora conheça as três horas suspeitas que se recusam a seguir a lista padrão de números: **4 horas é `よじ`** (não *yonji* nem *shiji*), **7 horas é `しちじ`** (embora *nanaji* seja muito usado ao telefone para maior clareza) e **9 horas é `くじ`** (não *kyūji*). Memorize o pequeno mantra rítmico **よ・しち・く (4, 7, 9)** e você terá conquistado todas as horas do relógio.",
              "Nos minutos, **`分`** alterna entre **ぷん** e **ふん** simplesmente para deixar a pronúncia mais fluida na língua. Minutos terminados em **1, 3, 4, 6, 8 e 10** viram **ぷん** (muitas vezes com um pequeno `っ` seco: `いっぷん` 1 min, `さんぷん` 3 min, `よんぷん` 4 min, `ろっぷん` 6 min, `はっぷん` 8 min, `じゅっぷん` 10 min). Minutos terminados em **2, 5, 7 e 9** permanecem suaves com **ふん** (`にふん`, `ごふん`, `ななふん`, `きゅうふん`). Repare como intervalos de 5 minutos (`ごふん`, `じゅっぷん`, `じゅうごふん`, `にじゅっぷん`, `さんじゅっぷん`) cobrem 90% das conversas reais sobre trens e encontros!",
              "Quando uma ação acontece em um **horário específico do relógio**, marque esse horário com a partícula de ponto exato **`に`**: `七時に起きます` ('Acordo às 7h'). Lembre-se, porém, do que vimos antes: palavras de tempo relativo como `今日` (hoje), `明日` (amanhã), `毎日` (todo dia) e `いつ` (quando) *não* levam `に`!",
            ],
          },
          {
            title: "Horas do Relógio em Ação (com a Partícula de Ponto Exato に)",
            items: [
              {
                en: "Que horas são agora? — São 4h30 da tarde.",
                literal: "Agora, que-hora é-? — Tarde quatro-hora-meia é.",
                note: "Lembre-se: 午後 vem *antes* da hora, e 4時 é よじ!",
              },
              {
                en: "Acordo às 7h todas as manhãs.",
                literal: "Toda-manhã sete-horas-às acordo.",
                note: "Sem に depois de 毎朝, mas com に de ponto exato depois de 七時.",
              },
              {
                en: "O trem parte às 9h10.",
                literal: "Trem quanto-a, nove-horas dez-minutos-às parte.",
                note: "9時 = くじ; 10分 = じゅっぷん.",
              },
              {
                en: "Chego em mais cinco minutos!",
                literal: "Restando cinco-minutos-em chego-viu.",
              },
            ],
          },
          {
            title: "Por Que o 4 Muda Tanto de Leitura?",
            body: "A leitura sino-japonesa mais antiga para 4 é **し**, que soa idêntica a **死** (morte). Na fala cotidiana — especialmente em números de quarto, andares de hospital e contagens — o japonês prefere a leitura nativa **よ / よん**. Ainda assim, expressões fixas de calendário e relógio como **四月 (しがつ)** e **四時 (よじ)** se cristalizaram há séculos, e é por isso que você ouve as duas!",
          },
        ],
      },
      "days-months-dates": {
        heading: "Dias da Semana, Meses e os Dez Primeiros Dias do Mês",
        blocks: [
          {
            paragraphs: [
              "Os dias da semana em japonês são pura fantasia poética — cada dia recebe o nome de um elemento celestial seguido de **`曜日 (ようび)`**: **月曜日** (segunda-feira, lua), **火曜日** (terça-feira, fogo), **水曜日** (quarta-feira, água), **木曜日** (quinta-feira, madeira/árvore), **金曜日** (sexta-feira, ouro/dinheiro — dia de pagamento!), **土曜日** (sábado, terra/solo) e **日曜日** (domingo, sol). Em calendários e placas de lojas, você quase sempre verá apenas o kanji único entre parênteses: `(月)`, `(火)`, `(水)`, `(木)`, `(金)`, `(土)`, `(日)`.",
              "Os meses são ainda mais simples: pegue os números de 1 a 12 e acrescente **`月 (がつ)`**. Mais uma vez, apenas o nosso trio conhecido **4, 7 e 9** precisa de atenção extra: **四月 (`しがつ` — abril)**, **七月 (`しちがつ` — julho)** e **九月 (`くがつ` — setembro)**. Todos os outros meses são completamente regulares (`いちがつ`, `にがつ`, `さんがつ`, `ごがつ`, `ろくがつ`...).",
              "Agora prepare-se para o único verdadeiro rito de passagem do tempo no N5: os **dias do mês**. Os dias 11 a 31 são quase todos super regulares (`じゅういちにち`, `じゅうににち`, com pequenos desvios no dia 14 `じゅうよっか`, dia 20 `はつか` e dia 24 `にじゅうよっか`). Já os dias **1 a 10** usam leituras japonesas nativas antigas: **dia 1 `ついたち`**, **dia 2 `ふつか`**, **dia 3 `みっか`**, **dia 4 `よっか`**, **dia 5 `いつか`**, **dia 6 `むいか`**, **dia 7 `なのか`**, **dia 8 `ようか`**, **dia 9 `ここのか`** e **dia 10 `とおか`**.",
              "Não entre em pânico tentando decorar todos os dez na força bruta de uma só vez! Note o eco sonoro prático: `ふつか` (2) / `むいか` (6) / `みっか` (3) / `よっか` (4) / `ようか` (8) compartilham as mesmas raízes nativas dos contadores gerais de objetos (`ひとつ・ふたつ・みっつ・よっつ`)! E repare que os dias 2 a 10 também servem como *duração em dias*: `みっか` significa tanto 'dia 3 do mês' quanto 'por três dias' (`一日` é a única divisão: `ついたち` para o dia 1º do mês, `いちにち` para um dia inteiro).",
            ],
          },
          {
            title: "Não Diga いちにち Quando Quiser Dizer 'Dia 1º do Mês'",
            wrong: {
              literal: "Mudei-me em abril um-dia-de-duração (pouco natural para uma data no calendário).",
            },
            right: {
              en: "Mudei-me no dia 1º de abril.",
            },
            explanation:
              "一日 tem duas leituras distintas: ついたち significa 'dia 1º do mês' (uma data no calendário), enquanto いちにち significa 'um dia inteiro' (uma duração, como em 一日中 = o dia todo).",
          },
          {
            title: "Marcando um Lámen Sem Viagem no Tempo",
            location: "Saída Sul de Kichijōji · Conferindo a Agenda no Celular",
            lines: [
              {
                speaker: "Mika",
                en: "Leo, quando vamos àquela casa de lámen nova? Você está livre no sábado, dia 4 de abril?",
              },
              {
                speaker: "Leo",
                en: "Shigatsu yokka… ah, estou livre sim! Que horas a gente se encontra?",
              },
              {
                speaker: "Mika",
                en: "Meu dentista é das 15h às 15h40, então que tal às 16h?",
              },
              {
                speaker: "Leo",
                en: "Combinado! Vou estar esperando em frente ao relógio da estação no dia 4 de abril às 16h.",
              },
            ],
            punchline:
              "Leo atravessou com sucesso três leituras diferentes de 四 em um único fôlego e comemorou discretamente com um soquinho no ar.",
          },
        ],
      },
      "kara-and-made": {
        heading: "Definindo Intervalos com から (De) e まで (Até)",
        blocks: [
          {
            paragraphs: [
              "Sempre que você olhar para a porta de um café no Japão, verá duas partículas fiéis segurando o horário de funcionamento: **`から`** (de / a partir de) e **`まで`** (até). Juntas, `[Início] から [Fim] まで` delimitam qualquer intervalo de **tempo** *ou* de **espaço** com clareza cristalina.",
              "Veja como esse único par é flexível:\n• **Horas do relógio**: `九時から五時まで` (das 9h às 17h)\n• **Dias da semana**: `月曜日から金曜日まで` (de segunda a sexta-feira)\n• **Lugares e distâncias**: `家から駅まで` (de casa até a estação); `東京から大阪まで` (de Tóquio até Osaka)",
              "Você nem precisa usar as duas metades ao mesmo tempo! Use `から` sozinho quando só o início importa (`授業は十時からです` — 'A aula começa às 10h'), ou `まで` sozinho quando só o limite importa (`五時まで待ちます` — 'Vou esperar até as 17h'). E repare que *nunca* se acumula `に` com `から` ou `まで` (`九時から`, nunca `九時にから`).",
            ],
          },
          {
            title: "Intervalos de Tempo e Distância com から〜まで",
            items: [
              {
                en: "O Kissaten Kohaku fica aberto das 8h da manhã às 19h da noite.",
                literal: "Kissaten Kohaku quanto-a, manhã 8-horas-de noite 7-horas-até é.",
              },
              {
                en: "Trabalho na empresa de segunda a sexta-feira.",
                literal: "Segunda-feira-de sexta-feira-até empresa-na trabalho.",
              },
              {
                en: "Daqui até a Estação Kichijōji são dez minutos a pé.",
                literal: "Daqui Estação-Kichijōji-até andando dez-minutos é.",
                note: "から〜まで funciona exatamente da mesma forma para distância física!",
              },
              {
                en: "As férias de verão vão de 1º a 20 de agosto.",
                literal: "Férias-de-verão quanto-a, agosto dia-1º-de dia-20-até é.",
                note: "Repare nas duas estrelas irregulares do calendário: 一日 (ついたち) e 二十日 (はつか)!",
              },
            ],
          },
        ],
      },
      "reading-real-shop-signs": {
        heading: "Decifrando uma Placa Real de Loja em Tóquio",
        blocks: [
          {
            paragraphs: [
              "Uma das primeiras vitórias mais gratificantes no Japão é chegar à porta de uma padaria ou café de bairro e ler de verdade a plaquinha de madeira pendurada na vitrine — sem precisar de aplicativo de tradução. Quase toda placa de loja no Japão usa exatamente os blocos desta lição: `営業時間` (horário de funcionamento), `〜から〜まで` (ou o til ondulado `〜`) e `定休日` (dia fixo de folga, geralmente seguido de um kanji de dia da semana como `水曜`!).",
              "Ouça Leo lendo com orgulho o quadro de giz do lado de fora do Kissaten Kohaku enquanto Kenji-san limpa a máquina de café expresso.",
            ],
          },
          {
            title: "Lendo o Quadro de Giz do Kenji-san Como um Local",
            location: "Kissaten Kohaku · Entrada Principal",
            lines: [
              {
                speaker: "Leo",
                en: "Kenji-san, consegui ler a placa! 'Horário de funcionamento: das 8h às 19h. Dia de folga: quarta-feira', certo?",
              },
              {
                speaker: "Kenji-san",
                en: "Uau, perfeito! Ah, só no dia 10 da semana que vem vou fechar às 14h, então fica atento.",
              },
              {
                speaker: "Leo",
                en: "Tōka… dia 10, né! Entendido. Nesse dia eu venho de manhã!",
              },
            ],
            punchline:
              "Kenji-san deslizou um mini-biscoito de cortesia pelo balcão — o diploma não oficial por dominar os dez primeiros dias do mês.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "que horas / ~ horas",
        note: "Atenção a 4時 (よじ), 7時 (しちじ), 9時 (くじ)",
      },
      {
        meaning: "~ minuto(s)",
        note: "1, 3, 4, 6, 8, 10 levam ぷん; 2, 5, 7, 9 levam ふん",
      },
      {
        meaning: "e meia (meia hora)",
        note: "三時半 = 3h30",
      },
      {
        meaning: "manhã (a.m.) / tarde-noite (p.m.)",
        note: "Colocado *antes* da hora: 午後四時",
      },
      {
        meaning: "que dia da semana",
        note: "月・火・水・木・金・土・日 + 曜日",
      },
      {
        meaning: "dia 1º do mês / um dia inteiro",
        note: "A leitura muda conforme o significado",
      },
      {
        meaning: "dia 4 / dia 10 / dia 20 do mês",
        note: "Datas irregulares importantes para reconhecer desde cedo",
      },
      {
        meaning: "de, a partir de (tempo ou lugar)",
        note: "Nunca combine com に (九時から, não 九時にから)",
      },
      {
        meaning: "até (tempo ou distância)",
        note: "Funciona tanto para intervalos de tempo quanto para distâncias",
      },
      {
        meaning: "horário de funcionamento / dia fixo de folga",
        note: "Aparece em quase todas as placas de lojas no Japão",
      },
    ],
    miniChecks: {
      "l18-check-four": {
        prompt: "Como se pronuncia 16h (4h da tarde) em japonês natural?",
        choices: ["ごご よんじ", "ごご よじ", "よじ ごご", "しじ ごご"],
        explanation: "午後 (tarde) vem *antes* da hora, e 4 horas é sempre lido よじ (não よんじ nem しじ).",
      },
      "l18-check-first": {
        prompt: "Qual leitura significa '1º de maio' (uma data no calendário)?",
        choices: ["ごがつ いちにち", "ごがつ ついたち", "ごがつ ひとひ", "ごがつ いっか"],
        explanation: "O dia 1º de qualquer mês é ついたち (enquanto いちにち significa a duração de um dia inteiro).",
      },
      "l18-check-karamade": {
        prompt: "Qual frase diz corretamente 'A biblioteca fica aberta das 9h às 18h'?",
        choices: [
          "図書館は九時にから六時にまでです。",
          "図書館は九時から六時までです。",
          "図書館は九時まで六時からです。",
          "図書館は九時をから六時までです。",
        ],
        explanation: "Use [Início] から [Fim] まで diretamente, sem acrescentar に.",
      },
      "l18-check-ni-relative": {
        prompt: "Qual expressão de tempo NÃO leva a partícula に?",
        choices: ["七時 (7h)", "月曜日 (segunda-feira)", "四月四日 (4 de abril)", "明日 (amanhã)"],
        explanation:
          "Horários exatos, dias da semana e datas específicas levam に, enquanto palavras de tempo relativo como 今日, 明日, 昨日 e 毎日 não levam.",
      },
    },
    takeaway:
      "Domine as exceções よ・しち・く (4, 7, 9) nas horas e nos meses, aprenda as dez primeiras datas nativas (de ついたち até とおか, além de 二十日 はつか), coloque 午前/午後 antes da hora e delimite qualquer agenda ou trajeto com から〜まで. Só com essas ferramentas, todo relógio, calendário e placa de loja no Japão se abre para você.",
    practiceTools: [
      {
        action: "Verifique leituras de datas e contadores",
        reason: "Confira leituras traiçoeiras de calendário como 一日, 四日, 八日 e 二十日 com áudio.",
      },
      {
        action: "Pratique vocabulário de tempo e dias do N5",
        reason: "Ganhe agilidade com os dias da semana, meses e palavras cotidianas de agenda.",
      },
    ],
  },
};

export const WRAP_UPS_16_18 = {
  "asking-the-right-question":
    "As palavras interrogativas em japonês normalmente permanecem na posição em que apareceriam suas respostas. Use どんな antes de um substantivo para 'que tipo de', どうして para 'por quê' e どうやって para 'como / de que maneira'; 〜はどうですか pode pedir uma opinião ou fazer uma sugestão.",
  "anyone-anything-nowhere":
    "Acrescente か a uma palavra interrogativa para formar uma expressão indefinida como だれか ('alguém'). Acrescente も e um predicado negativo para expressões como だれも〜ない ('ninguém'); partículas como に vêm depois de か em どこかに, mas antes de も em どこにも.",
  "clocks-calendars-time":
    "Use 時 e 分 para horas e minutos, e 半 para 'e meia'; algumas leituras são irregulares, incluindo よじ, しちじ e くじ. As datas do calendário também têm leituras especiais. Use から e まで para marcar o início e o fim de um intervalo.",
};

export const MEDIA_16_18 = {
  "asking-the-right-question.hero": {
    alt: "Leo segurando um pequeno mapa entre duas saídas da Estação Kichijōji enquanto Mika aponta com calma para a saída ensolarada",
    caption: "Saber quando perguntar どう, どんな, どうして ou どうやって poupa uma volta extra.",
  },
  "asking-the-right-question.section.core-question-words": {
    alt: "Leo e Mika organizam perguntas sobre uma pessoa, um lugar, um horário, um preço e um objeto",
    caption: "何, だれ, どこ, いつ e いくら perguntam cada uma por um tipo diferente de informação.",
  },
  "asking-the-right-question.section.dou-donna-doushite-douyatte": {
    alt: "Leo compara uma rota, uma coleção de itens, uma causa e um plano passo a passo com Mika",
    caption: "どう, どんな, どうして e どうやって perguntam sobre diferentes tipos de detalhes.",
  },
  "asking-the-right-question.section.wa-dou-desu-ka": {
    alt: "Leo pergunta a Mika o que ela acha de uma sobremesa no balcão de um café",
    caption: "〜はどうですか faz uma sugestão amigável ou pede uma opinião.",
  },
  "asking-the-right-question.section.putting-questions-together": {
    alt: "Leo e Mika fazem perguntas e respostas enquanto escolhem uma mesa em um café de jazz",
    caption: "Combine palavras interrogativas conhecidas para criar conversas naturais.",
  },
  "anyone-anything-nowhere.hero": {
    alt: "Leo agachado com a lanterna do celular debaixo de um banco em uma galeria de Tóquio ao entardecer enquanto Mika aponta para a luva de tricô perdida em cima de uma máquina de vendas",
    caption: "Palavra interrogativa + か ou も desbloqueia alguém, algo, ninguém e lugar nenhum de uma só vez.",
  },
  "anyone-anything-nowhere.section.question-plus-ka": {
    alt: "Leo procura entre pessoas e lugares possíveis por uma pessoa desconhecida e um objeto perdido",
    caption: "Palavra interrogativa + か significa alguém, algo, algum lugar ou algum dia.",
  },
  "anyone-anything-nowhere.section.question-plus-mo-negative": {
    alt: "Leo e Mika procuram em uma galeria tranquila e vazia, mas não encontram ninguém nem nada",
    caption: "Palavra interrogativa + も com verbo negativo significa ninguém, nada ou lugar nenhum.",
  },
  "anyone-anything-nowhere.section.particle-sandwich-rule": {
    alt: "Leo traça rotas possíveis em um mapa enquanto Mika compara um destino e um caminho vazio",
    caption: "Quando outra partícula acompanha か ou も, ela se posiciona conforme o padrão da palavra.",
  },
  "anyone-anything-nowhere.section.great-glove-rescue": {
    alt: "Leo encontra uma luva de tricô perdida em cima de uma máquina de vendas e a devolve ao dono",
    caption: "Uma busca pela luva no bairro coloca as palavras indefinidas em uma situação real.",
  },
  "clocks-calendars-time.hero": {
    alt: "Leo olhando o relógio de pulso em um balcão acolhedor de lámen em Tóquio sob um relógio marcando 4h00 enquanto Mika come calmamente um lámen fumegante ao lado dele",
    caption: "Por que 4 horas é よじ (não よんじ) e como から〜まで enquadra todo encontro de lámen.",
  },
  "clocks-calendars-time.section.telling-time-ji-fun": {
    alt: "Leo e Mika comparam vários relógios enquanto praticam como dizer as horas",
    caption: "Aprenda os contadores de horas e minutos, incluindo as três horas irregulares.",
  },
  "clocks-calendars-time.section.days-months-dates": {
    alt: "Leo e Mika organizam um calendário em branco com cartões de dias da semana e datas",
    caption: "Dias, meses e as dez primeiras datas têm padrões próprios para praticar.",
  },
  "clocks-calendars-time.section.kara-and-made": {
    alt: "Leo e Mika dividem lámen ao longo de uma linha do tempo marcada do início ao fim da refeição",
    caption: "から marca um ponto de partida e まで marca um ponto final.",
  },
  "clocks-calendars-time.section.reading-real-shop-signs": {
    alt: "Mika aponta para um relógio na vitrine de uma loja em Tóquio enquanto Leo lê o visor",
    caption: "Use o vocabulário de tempo para entender informações em lojas do dia a dia.",
  },
};

export const META_16_18 = {
  "asking-the-right-question": {
    levelBadge: "JLPT N5",
    title: "Fazendo a Pergunta Certa: どんな, どうして e どうやって",
    subtitle:
      "Palavras interrogativas essenciais do N5, perguntar 'que tipo', 'por quê', 'de que maneira' e 'que tal?'",
    summary:
      "Perdido entre duas saídas da Estação Kichijōji, Leo aprende a diferença entre どう, どんな, どうして e どうやって — além de como はどうですか abre sugestões amigáveis.",
    focusPoints: [
      "Palavras interrogativas: 何・だれ・どこ・いつ・いくら",
      "どんな (que tipo), どうして (por quê) e どうやって (como)",
      "Pedindo opiniões e fazendo sugestões: 〜はどうですか",
    ],
  },
  "anyone-anything-nowhere": {
    levelBadge: "JLPT N5",
    title: "Alguém, Algo, Lugar Nenhum: Indefinidos com か e も",
    subtitle: "Transformando palavras interrogativas em 'alguém', 'algo', 'ninguém' e 'lugar nenhum'",
    summary:
      "Procurar uma luva perdida em uma galeria tranquila ensina a Leo como encaixar か ou も em uma palavra interrogativa desbloqueia todo o sistema de pronomes indefinidos sem memorizar palavras novas.",
    focusPoints: [
      "Alguém / algo / algum lugar: だれか・なにか・どこか・いつか",
      "Ninguém / nada / lugar nenhum: だれも・なにも・どこにも (+ negativa)",
      "Posicionamento de partículas com pronomes indefinidos",
    ],
  },
  "clocks-calendars-time": {
    levelBadge: "JLPT N5",
    title: "Relógios, Calendários e Por Que Quatro Horas É Suspeito",
    subtitle: "Dizer as horas, datas, dias da semana e definir intervalos com から e まで",
    summary:
      "Tentar encontrar Mika para comer lámen às 16h no dia 4 do mês ensina a Leo por que os números japoneses mudam de leitura em horas e datas — e como から〜まで enquadra qualquer agenda.",
    focusPoints: [
      "Horas no relógio (〜時・〜分・半) e leituras irregulares (よじ・しちじ・くじ)",
      "Dias da semana e datas do calendário (ついたち〜とおか)",
      "Pontos de início e fim: から (de) e まで (até)",
    ],
  },
};
