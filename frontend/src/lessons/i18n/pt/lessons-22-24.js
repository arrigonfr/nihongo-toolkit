// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 22–24:
 * - cat-on-the-counter-iru-aru
 * - lists-choices-and-limits
 * - counters-without-tears
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_22_24 = {
  "cat-on-the-counter-iru-aru": {
    status: "draft",
    hook: {
      setting: "16h08 · Kissaten Kohaku, onde as chaves do apartamento de Leo desapareceram em outra dimensão",
      text: "Leo confere a mochila, confere os bolsos do casaco e depois se ajoelha ao lado do banquinho do café para olhar debaixo da mesa. 'Minhas chaves estão aqui? Não, espera — tem um gato no balcão, um jornal debaixo da cadeira e um guarda-chuva misterioso atrás da porta, mas *nada de chaves*!' Em português, 'há' ou 'tem' serve para gatos, chaves, cafés e shows sem piscar. O japonês traça uma linha clara e afetuosa atravessando o universo inteiro: **seres vivos que se movem por conta própria** usam **`います`**, enquanto **objetos, plantas, lugares e eventos** usam **`あります`**. Se você trocar os dois, vai acabar transformando Mochi em uma estátua decorativa de cerâmica.",
    },
    sections: {
      "iru-vs-aru": {
        heading: "Seres Vivos (います) vs. Objetos e Eventos (あります)",
        blocks: [
          {
            paragraphs: [
              "Dois dos verbos mais frequentes de todo o japonês são **`いる` (います)** e **`ある` (あります)**. Ambos significam 'existir / estar localizado / haver', mas dividem o mundo perfeitamente ao meio:",
              "• **`います` (verbo Ichidan `いる`)** é para **seres animados** — pessoas, gatos, cachorros, pássaros, peixes, insetos e até fantasmas ou personagens de desenho animado que se movem por vontade própria (`猫がいます` — Há um gato; `健司さんがいます` — Kenji-san está aqui).\n• **`あります` (verbo Godan `ある`)** é para **coisas inanimadas** — chaves, livros, prédios, parques, árvores/flores (plantas não saem andando por aí!) e **eventos** abstratos como festas, aulas ou reuniões (`鍵があります` — Há chaves; `明日テストがあります` — Há uma prova amanhã).",
              "Checagem rápida e divertida de casos-limite: e um robô fofo de entregas autônomo ou um peixinho dourado de estimação? Peixinhos dourados com certeza usam `います`! Um carro estacionado ou um robô de brinquedo quebrado usa `あります`, embora crianças usem `います` com alegria para um robô favorito se o imaginarem vivo. E lembre-se da única pequena irregularidade de `ある`: sua forma negativa simples é **`ない`** (e não *aranai*!), enquanto sua forma negativa educada é completamente regular: **`ありません`**.",
              "Repare também que **tanto `います` quanto `あります` marcam o que existe com `が`** (`猫がいます`, `鍵があります`) e marcam o **lugar onde existe com `に`** (`テーブルの上に鍵があります`). Nunca use `で` para existência estática — `で` é para ações ativas como comer ou estudar, enquanto `に` fixa o ponto onde algo *está*!",
            ],
          },
          {
            title: "Existência na Prática: がいます vs. があります",
            items: [
              {
                en: "Há um gato em cima do balcão.",
                literal: "Do-balcão topo-em gato (sujeito) existe.",
                note: "Gato = ser vivo → がいます.",
              },
              {
                en: "Minhas chaves não estão dentro da bolsa.",
                literal: "Da-bolsa interior-em chave (sujeito) não-existe.",
                note: "Chaves = objeto inanimado → がありません.",
              },
              {
                en: "Há uma livraria grande perto da estação.",
                literal: "Da-estação proximidade-em grande livraria existe.",
              },
              {
                en: "Há uma festa de boas-vindas nesta sexta-feira.",
                literal: "Desta-semana sexta-feira-em festa-de-boas-vindas existe.",
                note: "Eventos, aulas e reuniões também usam があります!",
              },
            ],
          },
        ],
      },
      "two-word-orders": {
        heading: "Duas Ordens de Palavras: 'Tem um Gato Aqui' vs. 'Onde Está Mochi?'",
        blocks: [
          {
            paragraphs: [
              "Dependendo do que você já sabe, o japonês permite inverter a frase com naturalidade em duas estruturas:",
              "1. **Apresentando algo novo (`[Lugar] に [Coisa] がいます / あります`)**: Você está descrevendo uma cena ou anunciando o que há em um lugar. `公園に犬がいます` ('Há um cachorro no parque'), `冷蔵庫に牛乳があります` ('Há leite na geladeira').\n2. **Localizando um tópico conhecido (`[Coisa] は [Lugar] にいます / あります`)**: Você já tem uma coisa ou pessoa específica em mente e quer dizer *onde* ela está! `もちは窓のそばにいます` ('Mochi está perto da janela'), `私の鍵はテーブルの下にあります` ('Minhas chaves estão debaixo da mesa').",
              "Veja com que clareza `は` e `が` cumprem exatamente os papéis vistos na Lição 13! Quando você pergunta 'Onde fica o banheiro?', o banheiro é o tópico conhecido, então você diz **`お手洗いはどこにありますか`** (ou simplesmente `お手洗いはどこですか`). Quando você pergunta 'O que há dentro daquela caixa?', o conteúdo é desconhecido, então você diz **`その箱の中に何がありますか`** (holofote `が`)!",
              "Fique de olho também no tempo verbal de `います` e `あります` ao contar histórias sobre o seu dia: a existência no passado é simplesmente **`いました`** ('estava lá / existia' para seres vivos) e **`ありました`** ('estava lá / existia' para objetos e eventos), enquanto o passado negativo é **`いませんでした`** e **`ありませんでした`**. Dizer `昨日、公園に可愛い犬がいました` ('Ontem havia um cachorro fofo no parque') ou `冷蔵庫に卵がありませんでした` ('Não havia ovos na geladeira') permite narrar descobertas do dia a dia sem esforço.",
            ],
          },
          {
            title: "Não Use で para Existência Estática (e Não Chame Mochi de あります!)",
            wrong: {
              literal: "Partícula de local de ação で + verbo inanimado あります para um gato vivo.",
            },
            right: {
              en: "Há um gato no balcão.",
            },
            explanation:
              "Os verbos de existência います e あります sempre combinam com a partícula de localização に (nunca で), e seres vivos como gatos e pessoas sempre usam います.",
          },
        ],
      },
      "spatial-position-nouns": {
        heading: "Indicando Pontos Exatos: 上・下・前・後ろ・中・外・隣・近く・間",
        blocks: [
          {
            paragraphs: [
              "Em português, 'em cima', 'debaixo', 'atrás' e 'dentro' funcionam como preposições ou locuções que vêm *antes* do substantivo ('em cima da mesa'). Em japonês, posições espaciais são na verdade **substantivos** — por isso elas se conectam ao ponto de referência com **`の`**: **`[Referência] の [Posição] に`** (literalmente 'no topo da mesa').",
              "Aqui está o seu mapa espacial completo do N5 — cada um segue exatamente a mesma fórmula `[Substantivo] の [Posição]`:\n• **上 (`うえ`)** — em cima de, acima de (`テーブルの上`)\n• **下 (`した`)** — debaixo de, abaixo de (`いすの下`)\n• **前 (`まえ`)** — na frente de (`駅の前`)\n• **後ろ (`うしろ`)** — atrás de (`ドアの後ろ`)\n• **中 (`なか`)** — dentro de (`かばんの中`)\n• **外 (`そと`)** — fora de (`店の外`)\n• **右 (`みぎ`) / 左 (`ひだり`)** — à direita / à esquerda de (`銀行の右`)\n• **隣 (`となり`)** — bem ao lado de (`郵便局の隣`)\n• **近く (`ちかく`)** — perto de (`公園の近く`)\n• **間 (`あいだ`)** — entre (`A と B の間` — repare no `と`!)",
              "Dica bônus do dia a dia: **`があります / がいます` também expressa 'ter'!** Em japonês, em vez de um verbo separado para 'ter' família, animais de estimação, tempo ou dinheiro, basta dizer `[Pessoa] は [Coisa] があります / がいます`: `私は姉が一人います` ('Eu tenho uma irmã mais velha'), `今日は時間があります` ('Eu tenho tempo hoje').",
            ],
          },
          {
            title: "隣 (となり) vs. 横 (よこ) vs. そば",
            body: "**隣 (`となり`)** significa bem ao lado na mesma categoria (a casa vizinha, a pessoa no assento ao lado). **横 (`よこ`)** significa ao lado/na lateral de algo (uma xícara ao lado de um notebook), e **そば** significa por perto (junto à janela). No N5, `隣` e `近く` vão resolver quase todas as situações!",
          },
          {
            title: "Operação: Encontrar as Chaves do Apartamento de Leo",
            location: "Kissaten Kohaku · Debaixo de Cada Cadeira e Almofada",
            lines: [
              {
                speaker: "Leo",
                en: "Que desastre! As chaves do meu apartamento não estão aqui! Elas estavam em cima da mesa agora mesmo.",
              },
              {
                speaker: "Mika",
                en: "Calma. Você olhou debaixo da cadeira ou dentro da bolsa?",
              },
              {
                speaker: "Leo",
                en: "Debaixo da cadeira só tinha um jornal. Dentro da minha bolsa também não estão.",
              },
              {
                speaker: "Kenji-san",
                en: "Ué? Espera um segundo. À esquerda do balcão, atrás da Mochi, tem alguma coisa brilhando.",
              },
            ],
            punchline:
              "Mochi estava calmamente sentada bem em cima do chaveiro de Leo, como um dragão guardando um tesouro de prata.",
          },
        ],
      },
      "giving-directions-landmark": {
        heading: "Descrevendo Pontos de Referência do Bairro sem Esforço",
        blocks: [
          {
            paragraphs: [
              "Quando você combina `があります / がいます` com `[Referência] の [Posição] に`, consegue dar direções cristalinas pelo bairro em segundos — seja para encontrar um amigo fora da Estação Kichijōji ou explicar onde fica sua padaria favorita entre o banco e a floricultura.",
              "Mais uma dica antes de ouvirmos Leo orientar seu colega de trabalho: observe como **`あります` e `います` também servem para perguntas educadas sobre o que existe em uma loja ou se um amigo está em casa**. Entrar em uma farmácia e perguntar `傘はありますか` ('Vocês têm guarda-chuvas?'), ou ligar para um café para perguntar `健司さんはいますか` ('O Kenji-san está?'), usa exatamente os mesmos dois verbos! Note que nessas frases, `は` marca aquilo que você está verificando (`傘は`, `健司さんは`), enquanto `が` destaca algo novo que você acabou de notar (`猫がいます！`). E sempre que responder negativamente — 'Não, não tem' ou 'Ela não está' — basta responder `いいえ、ありません` ou `いいえ、いません`. Dois verbos pequenos, conversas diárias infinitas.",
            ],
          },
          {
            title: "Verificando Disponibilidade e Família com あります / います",
            items: [
              {
                en: "Com licença, vocês têm tamanho grande?",
                literal: "Com-licença, grande tamanho quanto-a existe-?",
                note: "Em lojas, [Item] はありますか é o universal 'Vocês têm X?'",
              },
              {
                en: "Eu tenho uma irmã mais nova.",
                literal: "Eu quanto-a, irmã-mais-nova (sujeito) uma-pessoa existe.",
              },
              {
                en: "O banco fica bem ao lado dos correios.",
                literal: "Banco quanto-a, dos-correios ao-lado-em existe.",
              },
            ],
          },
          {
            title: "Explicando Onde o Kissaten Kohaku Se Esconde",
            location: "Ligação Telefônica · Guiando um Novo Colega até o Café",
            lines: [
              {
                speaker: "Leo",
                en: "Alô! O Kissaten Kohaku fica entre a livraria e a floricultura, viu?",
              },
              {
                speaker: "Coworker",
                en: "Ah, entendi! Tem uma bicicleta vermelha na frente da loja?",
              },
              {
                speaker: "Leo",
                en: "Isso mesmo! Além disso, tem uma gata branca perto da janela. Nós estamos nas mesas do fundo.",
              },
            ],
            punchline:
              "O colega entrou pela porta trinta segundos depois — guiado principalmente pela silhueta inconfundível de Mochi na janela.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "existir, estar (seres vivos)",
        note: "Verbo Ichidan; usado para pessoas e animais",
      },
      {
        meaning: "existir, estar (objetos, plantas, eventos)",
        note: "Verbo Godan; negativa simples irregular ない",
      },
      {
        meaning: "em cima, acima / embaixo, debaixo",
        note: "テーブルの上 = em cima da mesa",
      },
      {
        meaning: "frente / atrás",
        note: "駅の前 = na frente da estação",
      },
      {
        meaning: "dentro / fora",
        note: "かばんの中 = dentro da bolsa",
      },
      {
        meaning: "direita / esquerda",
        note: "カウンターの左 = à esquerda do balcão",
      },
      {
        meaning: "ao lado, vizinho",
        note: "銀行の隣 = ao lado do banco",
      },
      {
        meaning: "perto, próximo",
        note: "駅の近く = perto da estação",
      },
      {
        meaning: "entre",
        note: "A と B の間 = entre A e B",
      },
      {
        meaning: "chave",
        note: "アパートの鍵 = chaves do apartamento",
      },
    ],
    miniChecks: {
      "l22-check-cat": {
        prompt: "Qual frase diz corretamente 'Há dois cachorros no parque'?",
        choices: [
          "公園で犬が二匹あります。",
          "公園に犬が二匹あります。",
          "公園に犬が二匹います。",
          "公園で犬が二匹います。",
        ],
        explanation:
          "Localização estática usa に (e não で), e seres vivos como cachorros sempre usam います.",
      },
      "l22-check-event": {
        prompt: "Como se diz 'Há uma prova de japonês amanhã'?",
        choices: [
          "明日、日本語のテストがいます。",
          "明日、日本語のテストがあります。",
          "明日に、日本語のテストがあります。",
          "明日、日本語のテストをあります。",
        ],
        explanation:
          "Eventos como provas, festas e reuniões usam があります, e 明日 não leva に.",
      },
      "l22-check-between": {
        prompt: "Como se diz 'entre o café e a padaria'?",
        choices: [
          "喫茶店やパン屋の間",
          "喫茶店とパン屋の間",
          "喫茶店にパン屋の間",
          "喫茶店のパン屋の間",
        ],
        explanation: "Sempre ligue os dois pontos de referência com と antes de の間: A と B の間.",
      },
      "l22-check-have": {
        prompt: "Como se diz 'Tenho um irmão mais velho em Osaka'?",
        choices: [
          "大阪に兄があります。",
          "大阪で兄がいます。",
          "大阪に兄がいます。",
          "大阪に兄をいます。",
        ],
        explanation:
          "Familiares são pessoas vivas, portanto 'ter' ou localizá-los usa がいます com a partícula de localização に.",
      },
    },
    takeaway:
      "Use がいます para pessoas e animais, e があります para objetos, lugares, plantas e eventos — sempre combinando a localização estática com に (nunca で). Empilhe substantivos de posição espacial com [Referência] の [Posição] に (テーブルの上, 駅の近く, A と B の間), e lembre-se de que がいます / があります também funciona como o 'ter' natural do japonês.",
    practiceTools: [
      {
        action: "Revise substantivos espaciais e palavras de bairro",
        reason: "Pratique as leituras de 上, 下, 前, 後ろ, 隣, 近く e 間.",
      },
      {
        action: "Treine vocabulário N5 de lugares e objetos",
        reason: "Desenvolva reconhecimento rápido de substantivos cotidianos de cômodos, ruas e cidades.",
      },
    ],
  },

  "lists-choices-and-limits": {
    status: "draft",
    hook: {
      setting: "11h05 · Corredor de um supermercado em Kichijōji, preparando um piquenique de domingo no parque",
      text: "Leo está diante de uma cesta de compras cheia de bolinhos de arroz, chá verde, frango frito, uvas e lenços umedecidos. Quando Mika manda mensagem perguntando 'O que você comprou?', Leo digita `おにぎりとお茶とからあげとぶどうと……` até os polegares doerem. Por que essa lista pareceu uma auditoria de estoque? Porque em japonês, **`と`** promete uma lista *completa e fechada* — cada item, sem deixar nada de fora! Quando você só quer citar dois exemplos e dar a entender 'e coisas assim', o japonês oferece uma ferramenta muito mais leve: **`や (〜など)`**. Combine-a com **`か〜か`** para escolhas claras de 'ou' e **`だけ`** para limites precisos de 'apenas', e suas frases com substantivos soam naturais na hora.",
    },
    sections: {
      "exhaustive-to": {
        heading: "Listas Completas e Companhia: と ('E' / 'Com')",
        blocks: [
          {
            paragraphs: [
              "Você já conheceu **`と`** de passagem, e ele cumpre discretamente dupla função como uma das partículas mais limpas do japonês. A função nº 1 é o **'e' exaustivo para substantivos**: **`A と B`**. Quando você diz `パンとコーヒーを買いました` ('Comprei pão e café'), está dizendo ao ouvinte que pão e café formam a lista *inteira* — você não comprou secretamente três abacaxis também.",
              "A função nº 2 é **'junto com' uma pessoa**: **`[Pessoa] と [Verbo]`**. `ミカさんと公園へ行きます` ('Vou ao parque com a Mika'), `友達と映画を見ました` ('Assisti a um filme com um amigo'). Quer enfatizar 'juntos'? Acrescente **`いっしょに`** (`ミカさんといっしょに食べます`). E se você for *sozinho*, use **`一人で (ひとりで)`** — nunca `一人と`!",
              "Lembre-se da regra de ouro da Lição 21: **`と` SÓ conecta substantivos**. Ele nunca conecta verbos nem adjetivos (`食べる` + `飲む` usa forma `て`, não `と`; `安い` + `おいしい` usa `くて`, não `と`). Mantenha `と` estritamente na faixa dos substantivos e ele nunca vai falhar.",
            ],
          },
          {
            title: "As Duas Funções de と (Listas Completas de Substantivos e 'Com Alguém')",
            items: [
              {
                en: "Comi pão e ovos no café da manhã.",
                literal: "Café-da-manhã-para pão-e ovo (objeto) comi.",
                note: "Lista fechada: só pão e ovos, mais nada.",
              },
              {
                en: "Vou a um piquenique com a Mika no domingo.",
                literal: "Domingo-em Mika-san-com piquenique-para vou.",
              },
              {
                en: "Tomei café junto com o Kenji-san.",
                literal: "Kenji-san-com juntos café (objeto) bebi.",
              },
              {
                en: "Ontem à noite comi lámen sozinho.",
                literal: "De-ontem noite quanto-a, uma-pessoa-por lámen (objeto) comi.",
                note: "Fazer algo sozinho sempre usa 一人で (com で, nunca と).",
              },
            ],
          },
        ],
      },
      "open-ended-ya-nado": {
        heading: "Listas Abertas de Exemplos: や (〜など) ('Coisas Como A e B')",
        blocks: [
          {
            paragraphs: [
              "Agora imagine que você comprou dez itens para o piquenique, ou tem doze hobbies, ou seu quarto contém cama, escrivaninha, estante, violão, três luminárias e uma pilha suspeita de roupas. Listar tudo com `と` faria seu ouvinte dormir. É por isso que o japonês oferece **`や`**!",
              "**`A や B`** (frequentemente fechado com **`など`** — 'etc.') significa *'A, B e outras coisas assim.'* Ele sinaliza imediatamente que você está dando apenas alguns destaques representativos, não um inventário juramentado em tribunal: `おにぎりやお茶などを買いました` ('Comprei bolinhos de arroz, chá e coisas assim').",
              "Repare como `や` soa educado e leve ao responder perguntas como 'O que você gosta de fazer?' ou 'O que tem na sua bolsa?'. Dizer `本やノートが入っています` ('Tem coisas como livros e cadernos dentro') soa totalmente natural — enquanto `本とノートが入っています` dá a entender que sua bolsa contém *estritamente* um livro, um caderno e nem sequer uma caneta perdida.",
              "Em conversas casuais com amigos como Mika, você também vai ouvir **`とか`** fazendo exatamente o mesmo papel de `や` (`映画とか音楽とかが好き` — 'Gosto de filmes, música e essas coisas'). Embora `や (〜など)` seja sua ferramenta padrão e limpa do N5 tanto para conversas educadas quanto para a escrita, reconhecer `とか` na rua desbloqueia imediatamente metade do bate-papo casual em Tóquio — e impede que você o confunda com uma lista exaustiva de `と`.",
              "Uma checagem rápida de ritmo para **`A や B`** quando você tem mais de dois itens: assim como `と`, você pode encadear `や` entre dois ou três destaques e fechar o grupo com `など` (`本やノートやペンなど`). Porém, limite-se a dois ou três exemplos — toda a beleza de `や` é poupar o ouvinte de um catálogo gigante enquanto ainda pinta uma imagem clara!",
            ],
          },
          {
            title: "Não Misture と e など Juntos!",
            wrong: {
              literal: "と de lista fechada contradiz など de lista aberta ('etc.').",
            },
            right: {
              en: "Comprei maçãs, bananas e coisas assim no supermercado.",
            },
            explanation:
              "と significa 'estritamente estes e nenhum outro', então combiná-lo com など ('etc.') envia sinais contraditórios. Use や (com など opcional) sempre que a lista for aberta.",
          },
        ],
      },
      "choices-ka-and-limits-dake": {
        heading: "Escolhas de Um ou Outro (か〜か) e Limites Precisos (だけ)",
        blocks: [
          {
            paragraphs: [
              "E se você não estiver comprando *tanto* café quanto chá, mas escolhendo **um ou outro**? Conheça o conector de substantivos **`か`** ('ou'): **`A か B`** (ou **`A か B か`** ao destacar a escolha). `コーヒーか紅茶を飲みます` ('Vou beber café ou chá preto'), `土曜日か日曜日に会いましょう` ('Vamos nos encontrar no sábado ou no domingo').",
              "E agora conheça **`だけ`** ('apenas / só'), um dos limitadores mais limpos e fáceis do japonês. Encaixe `だけ` diretamente após um substantivo, número ou verbo na forma simples para colocar uma cerca nítida ao redor dele:\n• `水だけください` ('Só água, por favor')\n• `十分だけ待ちます` ('Vou esperar só dez minutos')\n• `見るだけです` ('Estou só dando uma olhada!' — frase de ouro ao passear por lojas de Tóquio!)",
              "Observe como **`だけ`** interage com partículas: `が` e `を` são muito frequentemente omitidos depois de `だけ` (`これだけ買いました` — 'Comprei só isto'), enquanto `に`, `で`, `から` e `まで` permanecem logo ao lado dele (`日曜日だけ休みです` / `一人だけで行きました`). Ao contrário de `しか〜ない` (que veremos no N4 e exige verbo negativo), **`だけ` combina alegremente com verbos positivos normais!**",
            ],
          },
          {
            title: "Escolhas (か) e Limites Exatos (だけ)",
            items: [
              {
                en: "No almoço vou escolher udon ou soba.",
                literal: "Almoço quanto-a, udon-ou-soba decido-por.",
              },
              {
                en: "Hoje eu só tomei café.",
                literal: "Hoje quanto-a, café-apenas bebi.",
                note: "を costuma ser omitido após だけ na fala natural.",
              },
              {
                en: "Com licença, estou só dando uma olhada.",
                literal: "Com-licença, um-pouco olhar-apenas é.",
                note: "Salva-vidas instantâneo quando vendedores simpáticos cumprimentam você!",
              },
              {
                en: "Por favor, espere só mais cinco minutos.",
                literal: "Restantes cinco-minutos-apenas espere-por-favor.",
              },
            ],
          },
          {
            title: "Quatro Conectores de Substantivos de Relance",
            body: "• **`A と B`**: A e B (lista completa, nada deixado de fora)\n• **`A や B (など)`**: coisas como A e B (amostra aberta)\n• **`A か B`**: A ou B (escolha um)\n• **`A だけ`**: apenas A / só A (combina com verbos positivos)",
          },
        ],
      },
      "picnic-basket-scene": {
        heading: "Desempacotando a Cesta de Piquenique em Inokashira",
        blocks: [
          {
            paragraphs: [
              "Estendidos sobre uma toalha azul de piquenique sob as árvores do parque, Leo, Mika e Kenji-san desempacotam o almoço de domingo. Ouça como `と`, `や〜など`, `か` e `だけ` funcionam juntos com fluidez em uma conversa cotidiana.",
              "Repare especialmente como soa natural misturar esses conectores em um bate-papo curto: Leo usa `や〜など` ao resumir a grande compra de lanches para não parecer que está lendo uma nota fiscal do supermercado, muda para `か` ao oferecer uma escolha entre duas bebidas (`緑茶か麦茶`), e Kenji-san usa `と` + `だけ` (`サンドイッチとプリンだけ`) porque trouxe *literalmente* esses dois itens e nada mais! Escolher o conector certo não é gramática pedante — é como falantes de japonês comunicam nuances exatas em uma única sílaba.",
              "Mais uma dica bônus para `だけ`: você pode até combinar `だけ` com palavras interrogativas ou quantidades para soar maravilhosamente educado e modesto — como `少しだけ話せます` ('Consigo falar só um pouquinho'), `ちょっとだけ手伝ってください` ('Por favor, me ajude só um segundinho') ou `一つだけ質問があります` ('Tenho só uma pergunta'). Acrescentar `だけ` suaviza quase qualquer pedido porque tranquiliza o ouvinte de que você não está pedindo muito.",
            ],
          },
          {
            title: "Piquenique de Domingo Sob as Árvores",
            location: "Parque Inokashira · Gramado Perto dos Pedalinhos de Cisne",
            lines: [
              {
                speaker: "Mika",
                en: "Nossa, Leo, quanta coisa! O que você comprou?",
              },
              {
                speaker: "Leo",
                en: "Comprei bolinhos de arroz, frango frito, uvas e coisas assim! Para beber temos chá verde ou chá de cevada.",
              },
              {
                speaker: "Kenji-san",
                en: "Obrigado! Acho que vou querer chá de cevada. Ah, da minha parte eu só trouxe sanduíches e pudim.",
              },
              {
                speaker: "Mika",
                en: "Pudim caseiro do Kenji-san?! Acho que hoje eu já fico feliz só com pudim e sanduíches!",
              },
            ],
            punchline:
              "Até um pombo curioso do parque se aproximou para inspecionar o pudim, provando que a confeitaria de Kenji-san transcende espécies.",
          },
          {
            title: "Dando uma Olhada em uma Loja Vintage no Caminho de Volta",
            location: "Nakamichi-dōri · Pequena Loja de Cerâmica",
            lines: [
              {
                speaker: "Clerk",
                en: "Bem-vindos! Estão procurando alguma coisa em especial?",
              },
              {
                speaker: "Leo",
                en: "Ah, com licença. Agora estou só dando uma olhada.",
              },
              {
                speaker: "Mika",
                en: "Leo, este prato azul ou esta caneca branca podem ser um ótimo presente para o Kenji-san!",
              },
            ],
            punchline:
              "Dez minutos depois de dizer 'estou só olhando', Leo saiu carregando uma caneca branca de cerâmica mesmo assim.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "e (lista completa de substantivos); com [pessoa]",
        note: "Nunca usado entre verbos ou adjetivos",
      },
      {
        meaning: "coisas como ~ e ~ (etc.)",
        note: "Lista aberta de exemplos de substantivos",
      },
      {
        meaning: "~ ou ~",
        note: "Conecta escolhas de substantivos: コーヒーか紅茶",
      },
      {
        meaning: "apenas, só",
        note: "Combina perfeitamente com verbos positivos",
      },
      {
        meaning: "junto, juntos",
        note: "Costuma reforçar [Pessoa] と",
      },
      {
        meaning: "sozinho, por conta própria",
        note: "Usa で, nunca と",
      },
      {
        meaning: "chá verde / chá de cevada",
        note: "Bebidas clássicas de piquenique e verão no Japão",
      },
      {
        meaning: "frango frito japonês",
        note: "Estrela dos piqueniques e bentôs",
      },
      {
        meaning: "feito à mão, caseiro",
        note: "手作りプリン = pudim caseiro",
      },
      {
        meaning: "prato, travessa",
        note: "Prefixo polido お + 皿 (さら)",
      },
    ],
    miniChecks: {
      "l23-check-ya": {
        prompt:
          "Você comprou sete lanches na loja e quer dar apenas dois exemplos ('bolinhos de arroz, maçãs, etc.'). Qual frase é melhor?",
        choices: [
          "おにぎりとりんごなどを買いました。",
          "おにぎりやりんごなどを買いました。",
          "おにぎりかりんごなどを買いました。",
          "おにぎりだけりんごを買いました。",
        ],
        explanation: "Listas abertas de exemplos usam や (opcionalmente seguido de など), nunca と.",
      },
      "l23-check-ka": {
        prompt: "Como se diz 'Vou no sábado ou no domingo'?",
        choices: [
          "土曜日と日曜日に行きます。",
          "土曜日や日曜日に行きます。",
          "土曜日か日曜日に行きます。",
          "土曜日だけ日曜日に行きます。",
        ],
        explanation: "Use か entre substantivos para expressar uma escolha de 'ou': 土曜日か日曜日.",
      },
      "l23-check-dake": {
        prompt:
          "Um vendedor simpático cumprimenta você e você quer dizer 'Estou só dando uma olhada.' Qual frase se encaixa?",
        choices: ["見るなどです。", "見るかです。", "見るだけです。", "見るとです。"],
        explanation:
          "Verbo na forma simples + だけです significa 'apenas [verbo]' — 見るだけです ('Estou só olhando').",
      },
      "l23-check-hitoride": {
        prompt: "Como se diz 'Assisti a um filme sozinho'?",
        choices: [
          "一人と映画を見ました。",
          "一人で映画を見ました。",
          "一人や映画を見ました。",
          "一人か映画を見ました。",
        ],
        explanation: "Fazer algo com alguém usa と, enquanto fazer algo sozinho usa 一人で.",
      },
    },
    takeaway:
      "Combine seu conector de substantivos ao significado exato: と para listas completas (e companhia), や (〜など) para amostras abertas, か para escolhas de um ou outro, e だけ para limites claros de 'apenas/só'. E sempre que for sozinho, troque と por 一人で.",
    practiceTools: [
      {
        action: "Compare と, や, か e だけ em textos reais",
        reason: "Veja como conectores de substantivos se comportam dentro de frases japonesas mais longas.",
      },
      {
        action: "Pratique substantivos N5 de comida e compras",
        reason: "Monte um repertório maior de substantivos para encaixar em suas listas e escolhas.",
      },
    ],
  },

  "counters-without-tears": {
    status: "draft",
    hook: {
      setting: "13h15 · Um animado balcão de almoço estilo izakaya e uma barraca de frutas em Kichijōji",
      text: "Leo tenta pedir dois cafés gelados, três passagens de trem e um melão em caixa absurdamente caro — e de repente descobre que, em japonês, os números se recusam a sair de casa pelados. Você não diz simplesmente 'três lápis' ou 'dois gatos'; você veste o número com um pequeno classificador de forma chamado **contador** (**助数詞**). Lápis, guarda-chuvas e trens de metrô compartilham **`本 (ほん)`** por serem longos e cilíndricos; ingressos, camisas e fatias de pizza compartilham **`枚 (まい)`** por serem planos; e Mochi reivindica **`匹 (ひき)`** para animais pequenos. Parece maluco no começo — até você perceber que o português já faz isso ('duas *folhas* de papel', 'três *xícaras* de café') e que um contador nativo universal resgata você sempre que der branco!",
    },
    sections: {
      "universal-native-counters": {
        heading: "Seu Paraquedas de Emergência: ひとつ〜とお (Contadores Nativos de 1 a 10)",
        blocks: [
          {
            paragraphs: [
              "Antes de memorizar um único contador especializado, coloque o paraquedas de segurança embutido do japonês: a **série universal de contadores nativos (`〜つ`)**. De 1 a 10, essas dez palavras podem contar quase qualquer objeto físico — maçãs, cadeiras, rosquinhas, bolsas, ideias e até pedidos de padaria — sempre que você não souber (ou não precisar de) um contador especializado!",
              "Ouça o ritmo cadenciado deles (de 1 a 10):\n• **1**: `ひとつ` (一つ) · **2**: `ふたつ` (二つ) · **3**: `みっつ` (三つ) · **4**: `よっつ` (四つ) · **5**: `いつつ` (五つ)\n• **6**: `むっつ` (六つ) · **7**: `ななつ` (七つ) · **8**: `やっつ` (八つ) · **9**: `ここのつ` (九つ) · **10**: `とお` (十 — repare que não tem `つ`!)\n• **Quantos?**: **`いくつ`**!",
              "Entre em qualquer padaria, casa de lámen ou café no Japão, aponte com naturalidade usando `これを` (Lição 15!) e diga **`これを二つください`** ('Dois destes, por favor'). Ninguém vai estranhar — na verdade, falantes nativos usam `ひとつ・ふたつ・みっつ` o dia inteiro para pães, guiozas, caixas e bolas de sorvete. (Apenas lembre-se de um limite: nunca use `〜つ` para *pessoas* ou *animais*!)",
            ],
          },
          {
            title: "O Paraquedas Universal 〜つ no Dia a Dia",
            items: [
              {
                en: "Com licença, três maçãs, por favor.",
                literal: "Com-licença, maçã (objeto) três-unidades por-favor.",
                note: "Repare na ordem natural das palavras: [Substantivo] + を + [Contador] + [Verbo]!",
              },
              {
                en: "Quantas malas você tem? — Duas.",
                literal: "Bagagem quanto-a, quantas-unidades existem-? — Duas-unidades é.",
              },
              {
                en: "Tenho uma pergunta.",
                literal: "Pergunta (sujeito) uma-unidade existe.",
                note: "〜つ conta até coisas abstratas como perguntas e motivos!",
              },
              {
                en: "Comprei quatro bolinhos de arroz.",
                literal: "Bolinhos-de-arroz (objeto) quatro-unidades comprei.",
              },
            ],
          },
        ],
      },
      "essential-ten-counters": {
        heading: "Os Dez Contadores Essenciais do N5 (Agrupados por Forma e Função)",
        blocks: [
          {
            paragraphs: [
              "Com `ひとつ〜とお` protegendo sua retaguarda, apenas dez contadores cotidianos cobrem 95% da vida real no Japão. Pense neles visualmente, por forma ou categoria:",
              "• **Pessoas — `人 (にん)`**: Atenção às duas leituras nativas especiais! **1 pessoa = `ひとり` (一人)**, **2 pessoas = `ふたり` (二人)**, depois regular `さんにん`, `よにん` (e não *yonnin*!), `ごにん`… (`何人ですか` — Quantas pessoas?).\n• **Objetos longos e cilíndricos — `本 (ほん)`**: lápis, garrafas, guarda-chuvas, bananas, árvores e até trens e filmes! (`いっぽん・にほん・さんぼん`)\n• **Objetos planos e finos — `枚 (まい)`**: papel, ingressos, camisas, pratos, fatias de pizza, fotos (`いちまい・にまい・さんまい` — zero mudanças de som!)\n• **Animais pequenos — `匹 (ひき)`**: gatos, cachorros, peixes, insetos (`いっぴき・にひき・さんびき`)\n• **Xícaras, copos e tigelas — `杯 (はい)`**: copos de água, xícaras de café, tigelas de lámen (`いっぱい・にはい・さんばい`)",
              "• **Objetos pequenos e compactos — `個 (こ)`**: maçãs, ovos, balas, borrachas, caixas (`いっこ・にこ・さんこ`)\n• **Livros e cadernos encadernados — `冊 (さつ)`**: livros, mangás, revistas (`いっさつ・にさつ・さんさつ`)\n• **Máquinas e veículos — `台 (だい)`**: carros, bicicletas, notebooks, celulares, TVs (`いちだい・にだい` — zero mudanças de som!)\n• **Andares de prédios — `階 (かい)`**: 1º andar `いっかい`, 2º `にかい`, 3º `さんがい` (`何階ですか` — Qual andar?)\n• **Idade — `歳 (さい)`**: `いっさい`, `はたち` (20 anos — famosa palavra especial!), `にじゅうごさい`.",
            ],
          },
          {
            title: "Por Que Ocorrem Mudanças de Som (e Como Prevê-las)",
            body: "Contadores que começam com **H** (`ほん`, `ひき`, `はい`) são os famosos camaleões — não para torturar você, apenas para deixar a fala mais rápida!\n• **1, 6, 8, 10** viram um **`っ + p`** bem marcado: `いっぽん`, `ろっぽん`, `はっぽん`, `じゅっぽん` (o mesmo para `いっぴき`, `いっぱい`!)\n• **3** (e a pergunta **なん**) suaviza para **`b`**: `さんぼん`, `さんびき`, `さんばい`, `なんぼん`\n• **2, 4, 5, 7, 9** permanecem com **`h`** normal: `にほん`, `よんほん`, `ごほん`!",
          },
        ],
      },
      "counter-placement-rule": {
        heading: "Onde o Contador Fica na Frase?",
        blocks: [
          {
            paragraphs: [
              "Aqui está um hábito discreto que faz estudantes soarem naturais na hora: em português, o número abraça o substantivo (`três cafés`). Em japonês, o lugar mais natural para o contador é **flutuando adverbialmente LOGO ANTES DO VERBO, DEPOIS da partícula `を` ou `が`**!",
              "Compare:\n• Japonês natural do dia a dia: **`コーヒーを二杯ください`** ('Café [objeto], duas-xícaras por-favor') / **`猫が三匹います`** ('Gatos [sujeito], três-animais existem').\n• Possível, porém mais pesado/específico: `二杯のコーヒーをください` (soa como 'as duas xícaras específicas de café').",
              "Repare que, quando o contador flutua logo antes do verbo, ele **não leva nenhuma partícula depois dele** (`ペンを三本買いました`, nunca `ペンを三本を買いました`!). Esse ritmo limpo `[Substantivo] を/が [Contador] [Verbo]` é o pulsar da contagem em japonês.",
              "E como perguntar **'quantos?'** com um contador específico? Basta prender **`何 (なん)`** diretamente na frente do contador: **`何人 (なんにん)`** ('quantas pessoas?'), **`何本 (なんぼん)`** ('quantas garrafas/lápis?'), **`何枚 (なんまい)`** ('quantas folhas/ingressos?'), **`何匹 (なんびき)`** ('quantos animais?'), **`何杯 (なんばい)`** ('quantas xícaras?'), **`何個 (なんこ)`** ('quantos itens pequenos?'), **`何冊 (なんさつ)`** ('quantos livros?'), **`何台 (なんだい)`** ('quantas máquinas?'), **`何階 (なんがい)`** ('qual andar?') e **`何歳 (なんさい)`** ('quantos anos?'). Repare como `何` dispara exatamente a mesma mudança sonora vozeada `b/g` que `三` (`なんぼん`, `なんびき`, `なんばい`, `なんがい`)!",
              "Uma curiosidade deliciosa sobre contadores japoneses para impressionar amigos no jantar: por que animais pequenos como Mochi usam `匹 (ひき)`, enquanto elefantes e cavalos usam `頭 (とう)` ('cabeças') e pássaros usam `羽 (わ)` ('asas')? Porque os contadores japoneses surgiram como atalhos visuais de como você segura ou enxerga um objeto — e, séculos atrás, monges espertos que não podiam comer quadrúpedes passaram até a contar coelhos com o contador de pássaros `羽 (わ)`, alegando que suas orelhas compridas pareciam asas! Hoje `匹` resolve quase todo animal de estimação que você encontrar em Tóquio, então pode guardar `頭` e `羽` para visitas ao zoológico.",
            ],
          },
          {
            title: "Não Diga いちにん / ににん para 1 ou 2 Pessoas (e Não Ponha を Depois do Contador)",
            wrong: {
              literal: "Leitura errada para 2 pessoas + を extra preso depois do contador.",
            },
            right: {
              en: "Vieram dois amigos. Duas garrafas de cerveja, por favor.",
            },
            explanation:
              "1 pessoa é ひとり e 2 pessoas é ふたり (nunca いちにん / ににん). E quando um contador flutua depois de が ou を antes do verbo, nunca acrescente um segundo を ou が depois dele.",
          },
          {
            title: "Pedindo Almoço para Três sem Suar Frio",
            location: "Balcão de Lámen e Guioza em Kichijōji",
            lines: [
              {
                speaker: "Server",
                en: "Bem-vindos! Quantas pessoas no grupo?",
              },
              {
                speaker: "Leo",
                en: "Três pessoas! Hum, três tigelas de lámen e dois pratos de guioza, por favor.",
              },
              {
                speaker: "Mika",
                en: "Uau, 'sanbai' saiu impecável! Além disso, podemos pedir três copos de água?",
              },
              {
                speaker: "Leo",
                en: "Sim! Ah, na volta para casa quero comprar dois mangás e uma caneta na livraria.",
              },
            ],
            punchline:
              "Leo acertou さんばい, にさつ e いっぽん em um único almoço — e só entrou em pânico brevemente quando a barraca de frutas vendeu melões por 8.000 ienes.",
          },
        ],
      },
      "department-store-floors": {
        heading: "Tour Rápido por uma Loja de Departamentos Japonesa",
        blocks: [
          {
            paragraphs: [
              "Nada testa contadores mais rápido do que uma loja de departamentos ou papelaria japonesa — andares (`階`), livros (`冊`), camisas (`枚`) e eletrônicos (`台`) vivem todos sob o mesmo teto. Ouça Leo e Mika procurando um cartão de aniversário e um guarda-chuva novo.",
              "E aqui vai o consolo mais amigável que você vai ouvir sobre contadores japoneses: até falantes nativos às vezes hesitam ao contar um objeto de formato curioso — digamos, um tsuru de origami ou um cacto em uma caneca — e recorrem alegremente a `ひとつ・ふたつ` ou `いっこ・にこ` (`個`). Você *não* precisa memorizar 300 contadores obscuros para armaduras samurais ou feixes de lenha! Domine `ひとつ〜とお` mais estes dez contadores essenciais (`人`, `本`, `枚`, `匹`, `杯`, `個`, `冊`, `台`, `階`, `歳`), mantenha o ritmo dos contadores com H (`いっぽん / さんぼん`) na ponta da língua, e você vai passar por restaurantes, bilheterias, livrarias e questões de audição do JLPT N5 com total confiança.",
            ],
          },
          {
            title: "Frases Cotidianas com Contadores Que Você Realmente Vai Dizer no Japão",
            items: [
              {
                en: "Reservei dois ingressos de cinema.",
                literal: "Do-cinema ingresso (objeto) duas-folhas-planas reservei.",
                note: "Ingressos são planos → 枚 (まい).",
              },
              {
                en: "Quero comprar uma bicicleta nova.",
                literal: "Nova bicicleta (objeto) uma-máquina comprar-quero.",
                note: "Veículos e eletrônicos → 台 (だい).",
              },
              {
                en: "Minha irmã mais nova faz vinte anos este ano.",
                literal: "Irmã-mais-nova quanto-a, este-ano 20-anos torna-se.",
                note: "20 anos tem a famosa leitura especial はたち!",
              },
            ],
          },
          {
            title: "Quatro Andares, Quatro Contadores",
            location: "Loja de Departamentos em Kichijōji · Saguão dos Elevadores",
            lines: [
              {
                speaker: "Leo",
                en: "Com licença, em que andar fica a livraria?",
              },
              {
                speaker: "Staff",
                en: "A livraria fica no 5º andar. Há um café no 1º andar e a seção de papelaria no 3º andar.",
              },
              {
                speaker: "Mika",
                en: "Então vamos comprar três cartões-postais no 3º andar e um guarda-chuva no 1º andar!",
              },
            ],
            punchline:
              "Cada contador combinou perfeitamente com sua forma — e o elevador tocou alegremente ao chegar no さんがい (3º andar).",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "1 a 10 itens gerais (quantos?)",
        note: "Contador universal de emergência para objetos",
      },
      {
        meaning: "contador para pessoas",
        note: "Atenção a ひとり (1), ふたり (2), よにん (4)",
      },
      {
        meaning: "objetos longos e cilíndricos",
        note: "いっぽん (1), さんぼん (3), ろっぽん (6)",
      },
      {
        meaning: "objetos planos e finos",
        note: "Papel, ingressos, camisas, pratos; sem mudanças de som",
      },
      {
        meaning: "animais pequenos",
        note: "いっぴき (1), さんびき (3), ろっぴき (6)",
      },
      {
        meaning: "xícaras, copos, tigelas",
        note: "いっぱい (1), さんばい (3)",
      },
      {
        meaning: "itens pequenos e compactos",
        note: "いっこ (1), ろっこ (6), じゅっこ (10)",
      },
      {
        meaning: "livros, cadernos e mangás encadernados",
        note: "いっさつ (1), はっさつ (8)",
      },
      {
        meaning: "máquinas, veículos, eletrônicos",
        note: "Carros, bicicletas, notebooks; sem mudanças de som",
      },
      {
        meaning: "andares de prédios / anos de idade",
        note: "3º andar = さんがい; 20 anos = はたち",
      },
    ],
    miniChecks: {
      "l24-check-hon": {
        prompt: "Qual contador você usa para 3 lápis, 1 guarda-chuva ou 2 garrafas de chá?",
        choices: ["〜枚 (まい)", "〜本 (ほん)", "〜匹 (ひき)", "〜冊 (さつ)"],
        explanation:
          "Itens longos e cilíndricos como lápis, guarda-chuvas e garrafas usam 〜本 (いっぽん, にほん, さんぼん).",
      },
      "l24-check-people": {
        prompt: "Como se pronunciam 'duas pessoas' (二人) e 'quatro pessoas' (四人)?",
        choices: ["ににん / しにん", "ふたり / よにん", "ふたり / よんにん", "ににん / よにん"],
        explanation:
          "Duas pessoas é ふたり (leitura nativa irregular) e quatro pessoas é よにん (perde o ん de よん).",
      },
      "l24-check-order": {
        prompt: "Qual frase usa o posicionamento mais natural do contador para 'Comprei duas camisas'?",
        choices: [
          "シャツを二枚を買いました。",
          "シャツを二枚買いました。",
          "シャツ二枚を買いました。",
          "シャツを二本買いました。",
        ],
        explanation:
          "Itens planos como camisas usam 枚, e o contador flutua naturalmente depois de を logo antes do verbo, sem um segundo を.",
      },
      "l24-check-sanbai": {
        prompt: "Como se pronuncia 三杯 ('três xícaras / tigelas')?",
        choices: ["さんはい", "さんぱい", "さんばい", "みはい"],
        explanation:
          "Contadores com H (ほん, ひき, はい) viram b- depois de 3 (さん): さんぼん, さんびき, さんばい.",
      },
    },
    takeaway:
      "Mantenha o contador nativo universal ひとつ〜とお como sua rede de segurança do dia a dia, aprenda os dez contadores de forma mais frequentes (人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳), lembre-se do ritmo sonoro dos contadores com H (1/6/8/10 → っp, 3 → b) e deixe os contadores flutuarem depois de を ou が logo antes do verbo.",
    practiceTools: [
      {
        action: "Verifique leituras e áudios de contadores",
        reason: "Confira pares com mudanças de som traiçoeiras como いっぽん/さんぼん e 一人/二人.",
      },
      {
        action: "Treine objetos cotidianos e contadores do N5",
        reason: "Pratique combinar substantivos comuns às suas famílias naturais de contadores.",
      },
    ],
  },
};

export const WRAP_UPS_22_24 = {
  "cat-on-the-counter-iru-aru":
    "Use いる para a existência de pessoas e animais e ある para coisas como objetos e plantas. O lugar da existência leva に: [lugar] に [coisa] がある / いる. Expressões de posição combinam um ponto de referência com の, como em テーブルの上に ('em cima da mesa').",
  "lists-choices-and-limits":
    "Use と para uma lista exaustiva de substantivos ou para companhia, や para exemplos de uma lista não exaustiva, か para uma escolha e だけ para um limite como 'apenas'. A expressão 一人で significa 'sozinho'.",
  "counters-without-tears":
    "O japonês costuma contar coisas com um número e um contador escolhido conforme o objeto, como 人 para pessoas, 枚 para objetos planos e 本 para objetos longos. Algumas combinações mudam a pronúncia. A série nativa ひとつ〜とお é útil para muitos itens gerais, mas não substitui todos os contadores específicos.",
};

export const MEDIA_22_24 = {
  "cat-on-the-counter-iru-aru.hero": {
    alt: "Leo apalpando os bolsos à procura das chaves perdidas dentro do Kissaten Kohaku enquanto Mochi está sentada com ar satisfeito no balcão bem em cima das chaves de latão",
    caption: "Chaves usam あります, gatos usam います — especialmente quando a gata está sentada em cima das chaves.",
  },
  "cat-on-the-counter-iru-aru.section.iru-vs-aru": {
    alt: "Mochi está sentada ao lado das chaves de Leo enquanto Mika contrasta a gata viva com o objeto inanimado",
    caption: "います descreve seres vivos; あります descreve objetos e eventos.",
  },
  "cat-on-the-counter-iru-aru.section.two-word-orders": {
    alt: "Leo entra em uma sala onde Mochi está presente e depois pergunta a Mika onde a gata está",
    caption: "O japonês pode apresentar o que existe ou perguntar onde está algo já conhecido.",
  },
  "cat-on-the-counter-iru-aru.section.spatial-position-nouns": {
    alt: "Leo e Mika inspecionam uma maquete de casa com gatos em miniatura em diferentes posições",
    caption: "Palavras de posição descrevem onde algo está em relação a outro objeto.",
  },
  "cat-on-the-counter-iru-aru.section.giving-directions-landmark": {
    alt: "Mika aponta um ponto de referência do bairro em um mapa para orientar Leo",
    caption: "Pontos de referência e palavras de localização deixam as direções pelo bairro mais claras.",
  },
  "lists-choices-and-limits.hero": {
    alt: "Leo e Mika desempacotando onigiri, morangos, tamagoyaki e chá verde sobre uma toalha xadrez de piquenique no Parque Inokashira",
    caption: "Preparando um piquenique no parque: listas completas com と, listas de exemplos com や e limites com だけ.",
  },
  "lists-choices-and-limits.section.exhaustive-to": {
    alt: "Leo e Mika dispõem todas as comidas e bebidas que trouxeram para um piquenique",
    caption: "と une uma lista exaustiva e também pode significar 'com'.",
  },
  "lists-choices-and-limits.section.open-ended-ya-nado": {
    alt: "Leo e Mika colocam alguns lanches de exemplo para o piquenique enquanto outros alimentos permanecem na cesta",
    caption: "や dá exemplos de uma lista maior e aberta.",
  },
  "lists-choices-and-limits.section.choices-ka-and-limits-dake": {
    alt: "Duas bebidas e um único doce estão sobre uma mesa de piquenique",
    caption: "か apresenta alternativas; だけ marca um limite claro.",
  },
  "lists-choices-and-limits.section.picnic-basket-scene": {
    alt: "Leo e Mika desempacotam a cesta de piquenique no Parque Inokashira",
    caption: "Um piquenique cria um cenário natural para listas, escolhas e limites.",
  },
  "counters-without-tears.hero": {
    alt: "Leo segurando um melão grande e dois cafés do lado de fora de uma barraca de frutas em Kichijōji enquanto conta nos dedos",
    caption: "Dois cafés, um melão e por que os contadores japoneses mudam de som para fluírem melhor na fala.",
  },
  "counters-without-tears.section.universal-native-counters": {
    alt: "Leo conta nos dedos uma variedade de pequenos objetos familiares",
    caption: "A série nativa ひとつ〜とお é uma alternativa flexível para contar objetos.",
  },
  "counters-without-tears.section.essential-ten-counters": {
    alt: "Comerciantes e Leo contam doces, itens planos, pessoas, frutas e objetos longos",
    caption: "Os contadores japoneses dependem do tipo e da forma do que você está contando.",
  },
  "counters-without-tears.section.counter-placement-rule": {
    alt: "Leo organiza blocos coloridos para mostrar onde um contador se encaixa em uma frase",
    caption: "Um contador geralmente segue seu número e vem antes do substantivo.",
  },
  "counters-without-tears.section.department-store-floors": {
    alt: "Leo e Mika passeiam por uma loja de departamentos e contam andares e itens",
    caption: "Uma loja de departamentos oferece vários itens reais para contar.",
  },
};

export const META_22_24 = {
  "cat-on-the-counter-iru-aru": {
    levelBadge: "JLPT N5",
    title: "Tem um Gato no Balcão: があります e がいます",
    subtitle: "Existência animada vs. inanimada e como localizar lugares com substantivos de posição espacial",
    summary:
      "Leo procura as chaves desaparecidas do seu apartamento pelo Kissaten Kohaku e aprende por que seres vivos usam がいます, objetos e eventos usam があります, e como o japonês empilha 上, 下, 前, 後ろ, 中 e 隣.",
    focusPoints: [
      "Existência: がいます (seres vivos) vs. があります (objetos e eventos)",
      "Estrutura de localização: [Lugar] に [Coisa] があります / がいます",
      "Substantivos de posição: 上・下・前・後ろ・中・外・隣・近く・間",
    ],
  },
  "lists-choices-and-limits": {
    levelBadge: "JLPT N5",
    title: "Listas, Escolhas e Limites: と, や, か〜か e だけ",
    subtitle: "Conectando substantivos com clareza usando と exaustivo, や aberto, 'ou' か〜か e 'apenas' だけ",
    summary:
      "Arrumar lanches para um piquenique no parque revela por que o japonês usa conectores diferentes para uma lista completa (と), uma lista de exemplos (や〜など), uma escolha de um ou outro (か〜か) e um limite exato (だけ).",
    focusPoints: [
      "Listas completas e 'com': と",
      "Listas abertas: や (〜など)",
      "Escolhas (か〜か) e limites (だけ)",
    ],
  },
  "counters-without-tears": {
    levelBadge: "JLPT N5",
    title: "Por Que Lápis e Gatos Se Recusam a Compartilhar o Mesmo Número",
    subtitle: "Contadores nativos japoneses (ひとつ〜とお) e as famílias essenciais de contadores do dia a dia",
    summary:
      "Pedir dois cafés, três ingressos e um melão suspeitamente pesado apresenta a Leo os contadores japoneses — além do っ pequeno e das mudanças de som vozeadas que fazem いっぽん e さんぼん fluírem na língua.",
    focusPoints: [
      "Contadores nativos universais (ひとつ〜とお)",
      "Contadores essenciais: 人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳",
      "Mudanças de som (eufonia) e posicionamento adverbial do contador",
    ],
  },
};
