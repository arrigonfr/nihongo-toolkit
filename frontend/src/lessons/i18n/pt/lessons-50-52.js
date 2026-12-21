// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 50–52:
 * - conditionals-to-and-ba
 * - conditionals-tara-and-nara
 * - even-if-temo-noni
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_50_52 = {
  "conditionals-to-and-ba": {
    status: "draft",
    hook: {
      setting:
        "13h10 · Parado diante de uma máquina de vendas iluminada na estação de Kichijōji e de um mapa de evacuação de emergência",
      text: "Em português, uma palavrinha só — 'se' — resolve quase tudo. O japonês se recusa a ser vago! Em vez disso, ele oferece **quatro lentes especializadas de 'se / quando'**, e vamos dividi-las com clareza em duas lições para você nunca se sentir sobrecarregado. Hoje, na Parte 1, Leo aperta um botão luminoso em uma máquina de sopa quente de milho e lê uma placa da estação: **`このボタンを押すと、お釣りが出ます`** (consequência automática **`と`**), **`もっと練習すれば、上手になります`** (condição hipotética geral **`ば`**) e **`地震が起きた場合は、外へ出てください`** (o oficial 'no caso de' **`場合は`**). Assim que você enxerga a personalidade exata de cada lente, as condicionais em japonês ficam surpreendentemente intuitivas!",
    },
    sections: {
      "automatic-to": {
        heading: "Lente 1: Causa e Efeito Automáticos, Natureza e Direções — 〜と",
        blocks: [
          {
            paragraphs: [
              "Pense em **`[Forma Simples Não-Passada] + と`** como uma **máquina de vendas ou fila de dominós**: *sempre que A acontece, B SEMPRE acontece automaticamente!* Sem decisão humana, sem 'talvez' — apenas pura causa e efeito, máquinas, estações do ano, hábitos e direções de rua!",
              "• **Máquinas e botões**: `このボタンを押すと、切符が出ます` ('Quando você aperta este botão, sai um bilhete.')\n• **Natureza e leis da física**: `春になると、桜が咲きます` ('Quando chega a primavera, as cerejeiras florescem.'); `水を冷やすと、氷になります` ('Quando você resfria a água, ela vira gelo.')\n• **Direções de rua**: `まっすぐ行くと、右に駅があります` ('Se você seguir em frente, a estação fica à direita.')\n• **Descoberta surpreendente no passado**: `ドアを開けると、もちが座っていた` ('Quando abri a porta, Mochi estava sentado lá!')",
              "Fique atento às **DUAS travas rígidas de `と`**:\n1. **Antes de `と`**: use SEMPRE a **forma simples não-passada** (`押すと`, `行くと`, `寒いと`, `雨だと` — nunca `押したと`!).\n2. **Depois de `と`**: **NUNCA coloque uma ordem, pedido, convite ou vontade pessoal (`てください`, `ましょう`, `たい`, `つもり`) depois de `と`!** Por quê? Porque `と` descreve apenas resultados *automáticos* — um ser humano decidindo 'vamos!' ou 'por favor me ligue!' não é uma lei da física! (Para pedidos e convites, use `たら` na Lição 51!)",
            ],
          },
          {
            title: "Resultados Automáticos e Direções Com 〜と",
            items: [
              {
                en: "Quando você aperta este botão, sai sopa quente.",
                literal: "Este botão aperta-to, quente sopa sai.",
                note: "Causa e efeito puro de máquina → と!",
              },
              {
                en: "Se você seguir reto por esta rua, vai ver o correio à esquerda.",
                literal: "Esta rua reto vai-to, esquerda-em correio é-visível.",
                note: "Dar direções é uma das funções nº 1 de と no dia a dia!",
              },
              {
                en: "Quando chega o inverno, os dias ficam mais curtos.",
                literal: "Inverno torna-se-to, dias curtos-tornam-se.",
              },
              {
                en: "Sempre que tomo café tarde da noite, não consigo dormir.",
                literal: "Noite-tarde café toma-to, não-consigo-dormir.",
                note: "Hábitos pessoais previsíveis também adoram と!",
              },
            ],
          },
          {
            title: "Nunca Coloque Um Pedido (〜てください) ou Convite (〜ましょう) Depois de と!",
            wrong: {
              literal: "Ordem/pedido てください não pode vir depois da condicional automática と.",
            },
            right: {
              en: "Quando você chegar à estação, por favor me ligue.",
            },
            explanation:
              "と é estritamente para resultados automáticos ou naturais. Sempre que a segunda metade for um pedido, ordem, convite ou intenção pessoal, troque para 〜たら (Lição 51) ou 〜場合は!",
          },
        ],
      },
      "hypothetical-ba": {
        heading: "Lente 2: Hipóteses Gerais e 'Se Ao Menos' — 〜ば",
        blocks: [
          {
            paragraphs: [
              "Agora conheça **`〜ば`** — a lente nítida e lógica de **'se [condição] for atendida, então [resultado] acontece'** (`Se você praticar todo dia, vai ficar bom`; `Se for barato, eu compro`; `Se sairmos agora, chegamos a tempo`).",
              "Montar a **forma `ば`** é incrivelmente regular em todas as classes de palavras:\n• **Verbos Godan**: troque o `-u` final para **`-e`** + **`ば`** (exatamente a mesma coluna `-e` dos verbos potenciais!) → `行く` → **`行けば`**, `飲む` → **`飲めば`**, `話す` → **`話せば`**, `買う` → **`買えば`**.\n• **Verbos Ichidan**: tire `る` e adicione **`れば`** → `食べる` → **`食べれば`**, `見る` → **`見れば`**.\n• **Verbos irregulares**: `する` → **`すれば`**, `来る (くる)` → **`来れば (くれば)`**.\n• **Verbos negativos (`〜ない`) e adjetivos い**: tire o `い` final e adicione **`ければ`**! → `行かない` → **`行かなければ`**, `安い` → **`安ければ`**, `寒い` → **`寒ければ`**, irregular `いい` → **`よければ`** ('se não se importar / se estiver tudo bem'!).\n• **Adjetivos な e Substantivos**: adicione **`なら(ば)`** (`暇なら`, `雨なら` — vamos explorar `なら` ainda mais a fundo na Lição 51!).",
              "Repare em dois recursos bacanas de **`ば`**: primeiro, ele brilha em verdades gerais, conselhos e provérbios (`練習すれば、きっと上手になります` — 'Se você praticar, com certeza vai ficar bom'; **`安ければ買います`** — 'Se for barato, eu compro'). Segundo, **`〜ばいいですか`** é uma forma excelente do dia a dia para pedir instruções (`どうやって行けばいいですか` — 'Como devo ir?'; `何時に来ればいいですか` — 'A que horas devo vir?'). *(Regra rápida: quando o primeiro verbo é uma ação ativa como `行けば` e as duas metades compartilham o MESMO sujeito, evite terminar com um pedido/vontade como `行けば買いたい` — use `たら` no lugar!)*",
            ],
          },
          {
            title: "Condições Hipotéticas Nítidas Com 〜ば",
            items: [
              {
                en: "Se você praticar um pouquinho todo dia, seu japonês vai melhorar!",
                literal: "Todo-dia pouco-a-pouco pratica-se, japonês habilidoso torna-se.",
              },
              {
                en: "Se for barata, eu compro aquela jaqueta.",
                literal: "Barata-se, aquela jaqueta compro.",
                note: "Adjetivo い 安い → 安ければ.",
              },
              {
                en: "Se você quiser, não quer tomar um café comigo?",
                literal: "Bom-se, juntos café tomar-não-quer?",
                note: "Irregular いい → よければ ('se estiver tudo bem para você') — abertura super educada no dia a dia!",
              },
              {
                en: "Com licença, onde devo fazer baldeação?",
                literal: "Com-licença, onde-em faz-baldeação-se bom é-?",
                note: "Vば + いいですか = 'O que / onde / como devo fazer?'",
              },
            ],
          },
        ],
      },
      "formal-baai-wa": {
        heading: "Lente 3: Cenários Oficiais e Específicos — 〜場合は ('No Caso de')",
        blocks: [
          {
            paragraphs: [
              "Por fim, olhe para qualquer placa de emergência de estação de trem, manual de instruções ou e-mail de escritório no Japão e você vai avistar imediatamente **`〜場合は (ばあいは)`** — literalmente **'no caso / na hipótese de ~'**!",
              "Como **`場合 (ばあい)`** é um substantivo ('caso / ocasião'), conectar palavras antes dele usa **exatamente as mesmas regras de modificadores de substantivos** da Lição 45:\n• **Verbo**: forma simples de dicionário, `た` ou `ない` + **`場合は`** (`雨が降った場合は` — no caso de chover; `わからない場合は` — caso não entenda)\n• **Adjetivo い**: mantém `い` (`気分が悪い場合は` — caso se sinta mal)\n• **Adjetivo な**: leva **`な`** (`必要な場合は` — caso seja necessário)\n• **Substantivo**: leva **`の`** (`雨の場合は` — em caso de chuva; `火事の場合は` — em caso de incêndio!).",
              "Diferente de `と`, **`〜場合は` combina perfeitamente com ordens educadas e instruções (`〜てください`)** — e é por isso que manuais, escolas e escritórios adoram essa estrutura (`遅れる場合は、必ず連絡してください` — 'Caso vá se atrasar, por favor não deixe de entrar em contato').",
            ],
          },
          {
            title: "Condicionais Parte 1 — Três Lentes Claras",
            body: "• **`〜と`**: Causa e efeito automáticos, máquinas, natureza, direções (SEM pedidos/vontade depois de `と`!)\n• **`〜ば`**: Hipóteses lógicas (`安ければ`, `よければ`, `練習すれば`), além de `〜ばいいですか` ('como devo...?')\n• **`〜場合は`**: Formal / oficial 'no caso de ~' (`雨の場合は`, `遅れる場合は〜てください`)",
          },
        ],
      },
      "vending-machine-and-office-manual": {
        heading: "Sopa Quente de Milho e Lendo Placas da Estação Como Um Profissional",
        blocks: [
          {
            paragraphs: [
              "Acompanhe Leo de uma máquina de vendas na plataforma gelada da estação de Kichijōji até um rápido treinamento de emergência no escritório — ouvindo `と`, `ば` e `場合は` cumprirem funções completamente diferentes.",
              "Preste atenção especial em como **`と`**, **`ば`** e **`場合は`** permanecem limpinhos em suas próprias faixas nas duas cenas: o botão da máquina dispara um resultado automático (`ボタンを押すとスープが出る`), Leo verifica uma condição lógica (`スイカを使えば買えるかな` — 'Se eu usar o Suica, será que dá para comprar?'), Mika oferece metade da sopa com o educado **`よければ`** e o mural do escritório apresenta instruções claras de segurança com **`地震が起きた場合は`** e **`雨の場合は`**. Melhor ainda, repare que **`もし`** ('se') pode ficar no início de `ば` ou `場合は` (`もし雨の場合は`) para sinalizar logo de cara que vem um cenário hipotético — e na Lição 51 vamos completar seu kit de quatro condicionais com `たら` e `なら`!",
              "Lembre-se também de que **`〜と`** até dá conta de surpresas vívidas no passado ao narrar uma história (`ドアを開けると、もちが座っていた` — 'Quando abri a porta, Mochi estava sentado lá!'). Reservar `と` para resultados automáticos, `ば` para condições lógicas e `場合は` para cenários oficiais dá a você precisão cristalina toda vez.",
            ],
          },
          {
            title: "O Mistério da Máquina de Sopa de Milho",
            location: "Estação de Kichijōji · Máquina de Vendas da Plataforma 3",
            lines: [
              {
                en: "Nossa, que frio! Ah, nesta máquina aqui, quando você aperta um botão vermelho, sai sopa quente de milho.",
              },
              {
                en: "Verdade! Ah, mas não tenho moedas suficientes. Será que consigo comprar se usar meu cartão Suica?",
              },
              {
                en: "Sim! Se você encostar bem aqui, compra na hora. Ah, a lata está quente, então toma cuidado.",
              },
              {
                en: "Ai, quente! Mas que delícia~! Se quiser, quer metade?",
              },
            ],
            punchline:
              "Nada aquece um trajeto de janeiro mais rápido do que sopa quente de milho de máquina de vendas e gramática impecável de と / ば.",
          },
          {
            title: "Lendo o Aviso de Emergência do Escritório",
            location: "Escritório de Leo · Mural do Corredor",
            lines: [
              {
                en: "Leo, você já leu o aviso do treinamento de prevenção de desastres da semana que vem?",
              },
              {
                en: "Sim! Estava escrito: 'Em caso de terremoto, sem usar o elevador, por favor saiam para fora pelas escadas.'",
              },
              {
                en: "Perfeito! Ah, ouvi dizer que, em caso de chuva, basta nos reunirmos no saguão do primeiro andar.",
              },
            ],
            punchline:
              "Agora cada máquina de vendas, mapa de direções e placa de emergência em Tóquio se lê com clareza cristalina para Leo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "quando / sempre que / se (resultado automático)",
        note: "Forma simples não-passada + と; sem ordens nem pedidos depois de と",
      },
      {
        meaning: "se ~ (condição hipotética)",
        note: "Godan -えば; Ichidan -れば; adj. い -ければ; いい → よければ",
      },
      {
        meaning: "no caso / na hipótese de ~",
        note: "Nの / adj. なな / V-simples + 場合は",
      },
      {
        meaning: "se você quiser, se estiver tudo bem para você",
        note: "Forma ば educada do irregular いい",
      },
      {
        meaning: "o que / como / onde devo ~?",
        note: "どこで降りればいいですか = Onde devo descer?",
      },
      {
        meaning: "máquina de vendas automática",
        note: "Abreviação de 自動販売機 (じどうはんばいき)",
      },
      {
        meaning: "trocados, moedas",
        note: "小銭が足りない = sem moedas suficientes",
      },
      {
        meaning: "fazer baldeação (trens/ônibus)",
        note: "Verbo Ichidan → 乗り換えれば",
      },
      {
        meaning: "terremoto",
        note: "地震が起きる = ocorre um terremoto",
      },
      {
        meaning: "treinamento de prevenção de desastres",
        note: "Comum em escolas e empresas japonesas",
      },
    ],
    miniChecks: {
      "l50-check-to-ban": {
        prompt: "Qual frase usa a condicional automática と CORRETAMENTE?",
        choices: [
          "家に帰ると、すぐ電話してください。",
          "この角を右に曲がると、駅が見えます。",
          "雨が降ると、映画を見ましょう。",
          "安かったと、買いました。",
        ],
        explanation:
          "Direções e visibilidade automática (駅が見えます) são território clássico de と; ordens, convites e passado não combinam com と.",
      },
      "l50-check-ba-form": {
        prompt: "Qual é a forma ば do adjetivo い 高い ('caro') e do irregular いい ('bom')?",
        choices: ["高えば / いけば", "高ければ / よければ", "高いれば / いいば", "高くれば / よくば"],
        explanation:
          "Adjetivos い tiram い e adicionam ければ (高ければ); o irregular いい usa o radical よ- (よければ).",
      },
      "l50-check-baai": {
        prompt: "Como se diz 'Em caso de chuva (雨), a partida é cancelada' usando 場合は?",
        choices: [
          "雨だ場合は、試合は中止です。",
          "雨の場合は、試合は中止です。",
          "雨な場合は、試合は中止です。",
          "雨と場合は、試合は中止です。",
        ],
        explanation: "場合 é um substantivo, então outro substantivo se conecta a ele com の: 雨の場合は.",
      },
      "l50-check-baiidesuka": {
        prompt:
          "Você quer perguntar a um atendente 'A que horas devo vir?' Qual frase usa 〜ばいいですか corretamente?",
        choices: [
          "何時に来ればいいですか。",
          "何時に来るばいいですか。",
          "何時に来てばいいですか。",
          "何時に来ますばいいですか。",
        ],
        explanation: "O irregular 来る (くる) vira 来れば (くれば) na forma ば → 何時に来ればいいですか.",
      },
    },
    takeaway:
      "Combine sua condicional da Parte 1 com a função exata: use 〜と para causa e efeito automáticos, máquinas, natureza e direções de rua (nunca seguido de pedidos, ordens ou convites); use 〜ば para condições hipotéticas nítidas (安ければ, 練習すれば, よければ) e para perguntar 'como devo?' (〜ばいいですか); e use 〜場合は para regras formais de 'no caso de', avisos de emergência e instruções educadas de escritório sempre que um cenário específico exigir passos claros de ação.",
    practiceTools: [
      {
        action: "Treine a forma ば em verbos e adjetivos",
        reason: "Fixe Godan -えば, Ichidan -れば e adjetivos い -ければ.",
      },
      {
        action: "Compare と, ば e 場合は em textos reais",
        reason: "Observe como cada condicional conecta orações em instruções e placas.",
      },
    ],
  },

  "conditionals-tara-and-nara": {
    status: "draft",
    hook: {
      setting:
        "18h05 · Esperando na estação de Kichijōji com Mika, decidindo o jantar e os planos de viagem do fim de semana",
      text: "Se o `と` e o `ば` da Lição 50 são chaves de precisão especializadas, o **`〜たら`** de hoje é o **canivete suíço multiuso das condicionais japonesas**! Quer dizer 'Se chover, vamos ficar em casa'? `たら`! 'Quando chegar à estação, me ligue'? `たら`! 'Quando abri a geladeira, o pudim tinha sumido!'? `たら`! E bem ao lado dele está **`〜なら`**, a virada conversacional esperta que reage diretamente ao que seu amigo *acabou* de dizer ('Ah, se você vai para Kyoto, deveria visitar este café!'). Além disso, você vai desbloquear duas ferramentas instantâneas de conselho: **`〜たらどう`** ('Por que você não...?') e **`〜たらいいですか`** ('O que eu devo fazer?').",
    },
    sections: {
      "all-purpose-tara": {
        heading: "O Campeão Multiuso: 〜たら ('Se / Quando / Assim Que')",
        blocks: [
          {
            paragraphs: [
              "Montar **`〜たら`** leva literalmente um segundo — porque você JÁ conhece a **forma `た`** do passado simples! Basta colar **`ら`** em QUALQUER forma do passado simples (verbos, adjetivos い, adjetivos な E substantivos!):\n• **Verbos**: `行った` → **`行ったら`**, `食べた` → **`食べたら`**, `飲んだ` → **`飲んだら`**, `行かなかった` → **`行かなかったら`**\n• **Adjetivos い**: `安かった` → **`安かったら`**, `寒かった` → **`寒かったら`**, `よかった` → **`よかったら`** ('se você quiser!')\n• **Adjetivos な e Substantivos**: `暇だった` → **`暇だったら`**, `雨だった` → **`雨だったら`**.",
              "Por que os estudantes adoram **`〜たら`**? Porque **ele tem ZERO restrições sobre o que vem na segunda metade!** Ordens (`駅に着いたら電話してください`), convites (`仕事が終わったら飲みに行きましょう`), desejos (`お金があったら旅行したいです`) e surpresas no passado (`ドアを開けたら雪が降っていた`) TODOS funcionam perfeitamente com `たら`!",
              "Repare que **`〜たら`** cobre TANTO **'se'** (futuro incerto: `明日雨だったら、家にいます` — 'Se chover amanhã, vou ficar em casa') QUANTO **'quando / assim que'** (sequência futura certa: `春になったら、京都へ行きたいです` — 'Quando chegar a primavera, quero ir para Kyoto'; `家に着いたら連絡してね` — 'Me avisa assim que chegar em casa!'). Sempre que você travar no meio de uma frase pensando em qual 'se/quando' escolher, **`〜たら`** quase nunca vai te deixar na mão!",
            ],
          },
          {
            title: "〜たら Multiuso na Fala Real do Dia a Dia",
            items: [
              {
                en: "Assim que o trabalho terminar, não quer ir jantar comigo?",
                literal: "Trabalho termina-assim-que, juntos jantar comer-para ir-não-quer?",
                note: "Convites (ませんか / ましょう) combinam sem esforço com たら!",
              },
              {
                en: "Se chover amanhã, vamos cancelar o piquenique.",
                literal: "Se amanhã chuva-for-tara, piquenique cancelar-vamos.",
                note: "Adicionar もし ('se') no começo destaca uma condição hipotética.",
              },
              {
                en: "Assim que chegar à estação, por favor me mande uma mensagem.",
                literal: "Estação-em chega-assim-que, mensagem enviar-por-favor.",
              },
              {
                en: "Se quiser, fique à vontade para comer estes doces também.",
                literal: "Bom-foi-se, estes doces-também por-favor comer-por-favor.",
                note: "よかったら (gêmeo informal de よければ) é o 'se você quiser!' mais simpático do Japão!",
              },
            ],
          },
        ],
      },
      "contextual-nara": {
        heading: "Reagindo ao Contexto: 〜なら ('Se For Esse o Caso / Falando Em...')",
        blocks: [
          {
            paragraphs: [
              "Agora conheça **`〜なら`** — a condicional definitiva de quem sabe ouvir na conversa! Enquanto `たら` espera a Ação A acontecer *primeiro* antes da Ação B (`京都に着いたら、お寺を見ます` — 'Quando chegarmos a Kyoto, vamos ver templos'), **`なら`** pega um assunto ou plano que **alguém acabou de mencionar** e diz: *'Ah, se ISSO é verdade / se você vai fazer X, então aqui vai a minha recomendação (mesmo ANTES de você ir)!'*",
              "Compare estas duas frases — este é o contraste mais claro de todo o JLPT N4:\n• **`京都へ行くなら、新幹線が便利ですよ`** (`なら` = 'Se você vai para Kyoto [como acabou de dizer], o Shinkansen é conveniente' — conselho ANTES da viagem!).\n• **`京都へ行ったら、清水寺を見てください`** (`たら` = 'Quando você chegar a Kyoto, por favor visite Kiyomizu-dera' — ação DEPOIS de chegar!).\nRepare que você NUNCA diria `京都へ行ったら、新幹線が便利です` — porque, depois que você já chegou a Kyoto, não precisa mais de trem para chegar lá!",
              "Anexar **`なら`** é super limpo: conecte direto a **substantivos** (`ラーメンなら` — 'Se for lámen...'), **adjetivos な** (`暇なら` — 'Se estiver livre...'), **adjetivos い** (`寒いなら` — 'Se estiver frio...') e **verbos na forma simples** (`行くなら` / `行ったなら` — nunca coloque `だ` antes de `なら`!). Você vai ouvir **`[Substantivo] なら`** o tempo todo para recomendações: **`おいしいコーヒーなら、喫茶店こはくが一番ですよ！`** ('Se é um café delicioso que você quer, o Kissaten Kohaku é o nº 1!').",
            ],
          },
          {
            title: "Use なら (E Não たら!) Para Conselhos Sobre Algo ANTES de Acontecer!",
            wrong: {
              literal: "Depois que chegar a Kyoto, é melhor reservar um hotel cedo (tarde demais!).",
            },
            right: {
              en: "Se você vai para Kyoto, é melhor reservar um hotel cedo!",
            },
            explanation:
              "たら exige que o primeiro evento aconteça ANTES do segundo. Ao dar um conselho ou reagir a um plano ANTES de ele acontecer, use sempre なら (行くなら).",
          },
        ],
      },
      "advice-tara-dou-and-tara-ii": {
        heading: "Dando Sugestões (〜たらどう) e Pedindo Conselhos (〜たらいいですか)",
        blocks: [
          {
            paragraphs: [
              "Encaixe duas terminações curtinhas de pergunta em **`〜たら`** e você desbloqueia imediatamente duas das frases mais úteis do dia a dia em Tóquio:",
              "1. **`〜たらどうですか`** (informal: **`〜たらどう？`** — **'Por que você não ~? / Que tal tentar ~?'**): Literalmente 'Se você fizesse V, como seria?' — uma sugestão descontraída e amigável! `疲れているなら、少し休んだらどうですか` ('Se você está cansado, por que não descansa um pouco?'), `わからないなら、先生に聞いたらどう？` ('Se não sabe, por que não pergunta ao professor?'). *(Nota: guarde para amigos e colegas — assim como `〜たほうがいい`, evite dar sugestões não solicitadas ao seu chefe!)*\n2. **`〜たらいいですか`** (**'O que / onde / como devo ~?'**): O gêmeo simpático exato de `〜ばいいですか` da Lição 50! `どの電車に乗ったらいいですか` ('Qual trem devo pegar?'), `部長へのお土産、何を買ったらいいですか` ('O que devo comprar de lembrancinha para o Buchō?'), `どうしたらいいかわかりません` ('Não sei o que devo fazer!').",
            ],
          },
          {
            title: "Sugestões Cotidianas e Pedidos de Conselho Com 〜たら",
            items: [
              {
                en: "Se sua cabeça está doendo, por que não toma remédio e vai dormir cedo?",
                literal: "Cabeça dói-se-for-assim, remédio tomando cedo dorme-se-como?",
                note: "Repare como なら (reagindo ao sintoma da pessoa) combina naturalmente com たらどう!",
              },
              {
                en: "Com licença, para ir a Kichijōji, de qual plataforma devo embarcar?",
                literal: "Com-licença, Kichijōji ir-para, qual-plataforma-de embarcar-se-bom-?",
              },
              {
                en: "Se for uma padaria deliciosa que você quer, a loja na esquina da Sunroad é a minha recomendação!",
                literal: "Deliciosa padaria-falando-nisso, Sunroad esquina-de loja recomendação é.",
              },
            ],
          },
          {
            title: "Todas as Quatro Condicionais Japonesas — Resumo Geral",
            body: "• **`〜と`**: Resultados automáticos, natureza, máquinas, direções\n• **`〜ば`**: Hipóteses lógicas (`安ければ`, `よければ`)\n• **`〜たら`**: 'Se / assim que' multiuso (funciona com pedidos, convites, surpresas no passado, `たらどう`, `たらいいですか`)\n• **`〜なら`**: Reagindo ao contexto / tópico ('Se for esse o caso / Se for X que você quer...')",
          },
        ],
      },
      "weekend-trip-planning-scene": {
        heading: "Planejando o Jantar e Um Bate-Volta a Hakone Com Mika",
        blocks: [
          {
            paragraphs: [
              "Junte-se a Leo e Mika na estação de Kichijōji enquanto planejam tanto o jantar de hoje à noite quanto uma escapada de fim de semana às águas termais de Hakone — ouvindo `たら`, `なら`, `たらどう` e `たらいいですか` irem e virem com naturalidade.",
              "Repare em mais uma joia cotidiana escondida dentro de **`〜たら`**: quando você combina **`たら`** com uma **surpresa no passado**, ele narra um momento vívido de descoberta — como **`ドアを開けたら、雪が降っていた！`** ('Quando abri a porta, estava nevando!') ou **`お店に行ったら、もう閉まっていた！`** ('Quando cheguei à loja, já estava fechada!'). Funciona de forma idêntica a `と` para descobertas repentinas, mas `たら` soa ainda mais caloroso e conversacional em histórias pessoais. Entre `と`, `ば`, `場合は`, `たら` e `なら`, você agora domina todo o mapa das condicionais japonesas — zero chute, máxima clareza!",
              "Na verdade, **`〜たら`** e **`〜なら`** formam uma dupla imbatível dentro da mesma conversa: você pode reagir ao assunto de um amigo com **`なら`** ('Se você vai para Hakone, pegue o Romancecar!') e imediatamente encadear o que fazer depois que ele chegar com **`たら`** ('Assim que chegar lá, experimente os ovos pretos!'). Domine esse ritmo limpo de antes-versus-depois e toda conversa sobre viagens, jantares e conselhos do dia a dia no Japão vai fluir sem esforço.",
            ],
          },
          {
            title: "Escolhendo o Jantar de Hoje e os Trens do Fim de Semana",
            location: "Estação de Kichijōji · Catraca de Bilhetes",
            lines: [
              {
                en: "Mika, neste próximo domingo quero fazer um bate-volta para Hakone. Como você acha que eu devo ir?",
              },
              {
                en: "Se você vai para Hakone, pegar o Romancecar saindo de Shinjuku é o mais fácil! A paisagem também é linda demais.",
              },
              {
                en: "Entendi! Então, assim que eu chegar a Hakone, para onde devo ir primeiro?",
              },
              {
                en: "Se o tempo estiver bom, por que você não pega o teleférico e vai conhecer Owakudani? Os ovos pretos são deliciosos!",
              },
            ],
            punchline:
              "Repare na divisão digna de livro didático de Mika: 箱根へ行くなら (antes de ir!) vs. 箱根に着いたら (depois de chegar!).",
          },
          {
            title: "Decisão Rápida Para o Jantar",
            location: "Entrada da Sunroad · 18h20",
            lines: [
              {
                en: "Ah, já está me dando fome. Se você quiser, vamos jantar agora?",
              },
              {
                en: "Bora, bora! Se for algo quentinho, qualquer coisa está ótima!",
              },
              {
                en: "Então vamos experimentar aquele lugar de oden que eu achei outro dia! Se estiver lotado, a gente vai na loja de udon ao lado.",
              },
            ],
            punchline:
              "A casa de oden tinha dois lugares vagos no balcão — e todas as quatro condicionais japonesas finalmente pareceram velhas amigas.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "se ~ / quando ~ / assim que ~",
        note: "Forma た do passado simples + ら; funciona com todos os tipos de segunda oração",
      },
      {
        meaning: "se for esse o caso / falando em ~",
        note: "Reage ao contexto; conecta-se direto a substantivos/adjetivos/verbos (sem だ)",
      },
      {
        meaning: "Por que você não ~? / Que tal ~?",
        note: "Sugestão amigável para colegas e amigos",
      },
      {
        meaning: "O que / onde / como devo ~?",
        note: "Pergunta cotidiana para pedir conselho",
      },
      {
        meaning: "se você quiser, se estiver tudo bem",
        note: "Abertura simpática do dia a dia para convites",
      },
      {
        meaning: "se (enfatiza hipótese)",
        note: "Combina com たら / ば: もし雨だったら",
      },
      {
        meaning: "viagem de bate-volta",
        note: "日帰り (voltar no mesmo dia) + 旅行 (viagem)",
      },
      {
        meaning: "paisagem, vista",
        note: "景色がきれい = a paisagem é linda",
      },
      {
        meaning: "fácil, confortável, sem esforço",
        note: "一番楽だよ = É o mais fácil/confortável",
      },
      {
        meaning: "oden (ensopado japonês de inverno)",
        note: "Daikon, ovos e bolinhos de peixe cozidos em caldo leve de dashi",
      },
    ],
    miniChecks: {
      "l51-check-nara-vs-tara": {
        prompt:
          "Seu amigo diz 'Estou pensando em ir para Hokkaido no mês que vem.' Você quer recomendar reservar as passagens cedo (ANTES de ele ir). Qual frase se encaixa?",
        choices: [
          "北海道へ行ったら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くなら、飛行機を早く予約したほうがいいよ。",
          "北海道へ行くと、飛行機を早く予約したほうがいいよ。",
          "北海道へ行かなかったら、飛行機を早く予約したほうがいいよ。",
        ],
        explanation: "Reagir ao plano de alguém com um conselho para ANTES da viagem usa なら (行くなら), nunca たら.",
      },
      "l51-check-tara-sequence": {
        prompt: "Como se diz 'Assim que você terminar de ler este livro, por favor me empreste' (読み終わる)?",
        choices: [
          "この本を読み終わったら、貸してください。",
          "この本を読み終わるなら、貸してください。",
          "この本を読み終わると、貸してください。",
          "この本を読み終わらたら、貸してください。",
        ],
        explanation:
          "A sequência 'assim que A acontecer, por favor faça B' usa sempre 〜たら: 読み終わったら、貸してください.",
      },
      "l51-check-taradou": {
        prompt:
          "Seu amigo diz que está com sono enquanto estuda. Como sugerir informalmente 'Por que você não toma café?'",
        choices: [
          "コーヒーを飲んだらどう？",
          "コーヒーを飲むたらどう？",
          "コーヒーを飲んでらどう？",
          "コーヒーを飲まないたらどう？",
        ],
        explanation: "Forma た do passado simples (飲んだ) + らどう = 飲んだらどう？ ('Por que você não toma café?').",
      },
      "l51-check-taraiidesuka": {
        prompt: "Você quer perguntar a um amigo 'O que devo levar (持っていく) para a festa?'",
        choices: [
          "パーティーに何を持っていくたらいいですか。",
          "パーティーに何を持っていったらいいですか。",
          "パーティーに何を持っていくならいいですか。",
          "パーティーに何を持っていくといいですか。",
        ],
        explanation: "Use V(forma た) + らいいですか: 持っていった + らいいですか → 持っていったらいいですか.",
      },
    },
    takeaway:
      "Faça de 〜たら (passado simples + ら) seu coringa multiuso de 'se / assim que' para pedidos, convites e conselhos (〜たらどう / 〜たらいいですか), e recorra a 〜なら sempre que reagir ao que alguém acabou de dizer ou recomendar algo antes de uma viagem ou evento acontecer (京都へ行くなら / おいしいコーヒーなら).",
    practiceTools: [
      {
        action: "Treine a forma た do passado simples para 〜たら instantâneo",
        reason: "Lembrar rápido a forma た torna montar 〜たら natural em todo verbo e adjetivo.",
      },
      {
        action: "Compare たら e なら em conversas reais",
        reason: "Veja como ambas as condicionais estruturam conselhos e planos do dia a dia.",
      },
    ],
  },

  "even-if-temo-noni": {
    status: "draft",
    hook: {
      setting:
        "14h05 · Parado sob uma chuva leve do lado de fora de uma confeitaria famosa de Kichijōji, encarando uma plaquinha de 'ESGOTADO'",
      text: "Leo esperou quarenta minutos na garoa por uma torta de castanha de edição limitada — só para a última torta desaparecer bem na frente do seu nariz! Sinta as três marchas emocionais distintas que esse momento dispara em japonês: **'Mesmo que** eu espere uma hora, quero provar!' (**`〜ても`**), **'Mesmo tendo** esperado quarenta minutos na chuva, esgotou!!' (**`〜のに`** — pura descrença frustrada!) e **'Mesmo assim**, vou voltar sábado que vem!' (**`それでも`** — determinação resiliente!). Domine **`ても`**, **`のに`**, **`それでも`** e o contraste paralelo **`は〜が、…は〜`** hoje, e seu japonês ganhará verdadeiro impacto emocional.",
    },
    sections: {
      "concession-temo": {
        heading: "Mesmo Que / Embora (Concessão Calma): 〜ても (〜でも)",
        blocks: [
          {
            paragraphs: [
              "Você já conheceu `〜ても` dentro de permissão (`入ってもいいですか` — 'mesmo que eu entre, está bom?'). Tire **`〜ても`** de lá e ele vira o limpo e versátil **'mesmo que ~ / embora ~'** do japonês!",
              "Monte sem esforço em todas as classes de palavras:\n• **Verbos**: forma `て` + **`も`** (verbos com `で` sonoro levam **`でも`**) → `雨が降っても行きます` ('Mesmo que chova, eu vou'), `いくら食べても太りません` ('Por mais que eu coma, não engordo!'), negativo `寝なくても大丈夫` ('Mesmo que eu não durma, está tudo bem').\n• **Adjetivos い**: tire `い` + **`くても`** → `高くても買います` ('Mesmo que seja caro, eu compro'), `寒くても公園を走ります` ('Mesmo que esteja frio, eu corro no parque').\n• **Adjetivos な e Substantivos**: adicione **`でも`** → `雨でも試合はあります` ('Mesmo com chuva, há jogo'), `日曜日でも働きます` ('Mesmo aos domingos eu trabalho'), `不便でもこの町が好きです` ('Mesmo sendo inconveniente, eu amo esta cidade').",
              "Repare em um bônus super útil: combine **`いくら`** ('por mais que / não importa quanto') ou **`どんなに`** ('por mais que') no início com **`〜ても`** no final para dizer **'por mais que ~'**: **`いくら練習しても、まだ難しいです`** ('Por mais que eu pratique, ainda é difícil!').",
            ],
          },
          {
            title: "'Mesmo Que / Por Mais Que' Resiliente Com 〜ても",
            items: [
              {
                en: "Mesmo que chova amanhã, o jogo de futebol ainda vai acontecer.",
                literal: "Amanhã, chuva cai-mesmo-que futebol-de jogo existe.",
              },
              {
                en: "Mesmo que seja um pouco caro, quero tomar um café delicioso.",
                literal: "Um-pouco caro-mesmo-que, delicioso café beber-quero.",
                note: "Adjetivo い 高い → 高くても.",
              },
              {
                en: "Por mais que eu pesquisasse, não consegui descobrir como ler aquele kanji.",
                literal: "Por-mais-que pesquise-mesmo-que, aquele kanji-de leitura não-entendi.",
              },
              {
                en: "Mesmo nos fins de semana, este café é silencioso e relaxante.",
                literal: "Fim-de-semana-mesmo, este café silencioso-e acalma.",
              },
            ],
          },
        ],
      },
      "frustrated-contrast-noni": {
        heading: "Apesar de / Mesmo Tendo! (Surpresa, Arrependimento e Frustração): 〜のに",
        blocks: [
          {
            paragraphs: [
              "Agora aumente o volume emocional! Enquanto **`〜ても`** pode ser hipotético ('mesmo *que* chova amanhã') e de cabeça fria, **`〜のに`** é SEMPRE sobre um **FATO REAL que bateu de frente com as suas expectativas** — carregando uma **frustração, decepção ou descrença surpresa** inconfundível!",
              "Sinta a diferença:\n• `薬を飲んでも治らない` ('Mesmo que eu tome remédio, não cura' — observação calma).\n• **`薬を飲んだのに、まだ熱が下がらない！`** ('**Mesmo tendo** tomado remédio, minha febre AINDA não baixou!!' — descrença frustrada!).\n• **`四十分も並んだのに、売り切れてしまった！`** ('**Mesmo tendo** ficado quarenta minutos inteiros na fila, esgotou!!')",
              "Confira a regra limpa de conexão — exatamente a mesma regra do **`な`** de `ので` e `んです`:\n• **Verbo / Adjetivo い**: forma simples + **`のに`** (`並んだのに`, `高いのに`, `勉強したのに`)\n• **Adjetivo な / Substantivo**: **`な` + `のに`** (`日曜日なのに` — 'Mesmo sendo domingo!', `静かなのに` — 'Mesmo sendo silencioso!').",
              "E guarde UMA grande regra para **`〜のに`**: como `のに` reage emocionalmente a uma *realidade inesperada*, **nunca coloque um pedido, ordem ou convite (`てください`, `ましょう`) depois de `のに`** — e, na fala informal, amigos até terminam a frase bem em **`のに！`** com um suspiro (`せっかく作ったのに！` — 'E olha que eu tive todo o trabalho de fazer!!').",
            ],
          },
          {
            title:
              "Use なのに (Nunca だのに!) Depois de Substantivos e Adjetivos な — E Nada de Ordens Depois de のに!",
            wrong: {
              literal: "だ errado antes de のに, e てください não pode vir depois de のに.",
            },
            right: {
              en: "Mesmo hoje sendo folga, tenho trabalho. Porque está chovendo, por favor leve um guarda-chuva.",
            },
            explanation:
              "Substantivos e adjetivos な levam なのに (休みなのに, 便利なのに), e のに expressa contraste inesperado — nunca causa para ordens.",
          },
        ],
      },
      "soredemo-and-parallel-wa-ga": {
        heading: "'Mesmo Assim' Resiliente (それでも) e Contraste Paralelo (〜は〜が、〜は〜)",
        blocks: [
          {
            paragraphs: [
              "Quando você termina uma frase descrevendo um contratempo ou uma realidade difícil (`。`), como começar a frase seguinte com resiliência firme — **'Mesmo assim / Ainda assim / Mesmo com tudo isso…'**? Conheça **`それでも`**! `日本語の漢字は本当に難しいです。それでも、毎日少しずつ勉強しています` ('Os kanjis japoneses são muito difíceis. Mesmo assim, eu estudo um pouquinho todo dia!'). Repare como **`それでも`** soa muito mais forte e resiliente do que o suave `でも` ('mas') — ele encara o obstáculo de frente e segue em frente mesmo assim!",
              "Por fim, conheça uma estrutura super limpa de contraste do N4 que você vai usar sempre que comparar dois lados de um cenário: **`A は〜が、B は〜`** (usando duas partículas **`は`** contrastivas separadas por `が / けど`!).\n• `コーヒーは飲みますが、紅茶はあまり飲みません` ('Café eu tomo, *enquanto* chá preto quase não tomo.')\n• `平日は忙しいですが、週末は暇です` ('Dias de semana são corridos, *já* os fins de semana são livres.')\n• `夏は暑いですが、冬は寒いです` ('O verão é quente, *enquanto* o inverno é frio.').",
            ],
          },
          {
            title: "Kit de Concessão e Contraste",
            body: "• **`〜ても / 〜でも`**: 'Mesmo que / por mais que' (hipotético ou concessão calma)\n• **`〜のに`** (`なのに` para substantivos/adj. な): 'Mesmo tendo / apesar de!' (fato real + frustração/surpresa)\n• **`それでも`**: 'Mesmo assim / ainda assim' (começa uma nova frase resiliente)\n• **`A は〜が、B は〜`**: Contraste equilibrado lado a lado",
          },
        ],
      },
      "sold-out-chestnut-tart": {
        heading: "A Grande Decepção da Torta de Castanha (E a Volta Por Cima)",
        blocks: [
          {
            paragraphs: [
              "Fique sob o guarda-chuva de Leo do lado de fora da confeitaria mais famosa de Kichijōji — onde uma plaquinha de 'ESGOTADO' dispara o ápice do drama de `のに`, seguido rapidamente pela resiliência de `ても` e `それでも`.",
              "Antes de entrar na chuva com Leo e Mika, repare em um contraste super útil entre **`〜のに`** e o **`〜が / 〜けど`** da Lição 36! Ambos podem ser traduzidos para o português como 'embora / apesar de', mas a temperatura emocional é completamente diferente. **`高いですが、おいしいです`** (`が`) é calmo, equilibrado e educado ('É caro, *mas* é delicioso'). **`高いのに、あまりおいしくなかった！`** (`のに`) praticamente sacode as mãos em descrença frustrada ('*Mesmo sendo* caro, nem estava muito bom!!'). Guarde **`のに`** para surpresa, arrependimento ou frustração genuínos — e mantenha **`が / けど`** para contrastes calmos e educados do dia a dia.",
              "Repare também em como **`せっかく`** ('com grande esforço / fazendo questão de') adora formar dupla com **`〜のに`**: **`せっかく早く来たのに！`** ('E olha que a gente fez questão de vir cedo!!'). Essa única dupla é uma das reações mais expressivas e autênticas que você vai ouvir no Japão!",
              "Mantenha todas as quatro ferramentas de concessão e contraste no bolso — o calmo **`〜ても`**, o frustrado **`〜のに`**, o resiliente **`それでも`** e o equilibrado **`A は〜が、B は〜`** — e veja como agora você consegue expressar decepção, garra e comparações com nuances sem nunca achatar seus sentimentos em um único 'mas' genérico — seja esperando doces na chuva ou mantendo viva sua sequência de estudos de japonês toda semana!",
            ],
          },
          {
            title: "Quarenta Minutos na Chuva Por Uma Torta Esgotada",
            location: "Confeitaria de Kichijōji · Do Lado de Fora da Porta de Vidro",
            lines: [
              {
                en: "Não pode ser!! Mesmo tendo ficado quarenta minutos inteiros na fila na chuva, a torta de castanha esgotou!!",
              },
              {
                en: "Nossa, e olha que a gente fez questão de vir cedo! E ainda por cima, mesmo sendo tarde de dia de semana, estou chocada de estar tão lotado assim.",
              },
              {
                en: "Ainda assim, os bolos daqui são realmente populares, né. São caros, mas mesmo assim deve ter gente que vem comprar toda semana.",
              },
              {
                en: "Beleza! Na semana que vem, mesmo se estiver chovendo, vamos vir às dez da manhã e conseguir nossa revanche com certeza! Mesmo esperando uma hora, vale a pena comer!",
              },
            ],
            punchline:
              "No caminho de volta, Mika avistou uma barraquinha aconchegante de crepe sem fila nenhuma — e os dois concordaram que crepes de chocolate com banana amenizaram bastante a tragédia da torta.",
          },
          {
            title: "Equilibrando Estudo e Trabalho no Kissaten Kohaku",
            location: "Kissaten Kohaku · Cabine Silenciosa à Noite",
            lines: [
              {
                en: "Puxa, que pena. Mas você também tem se esforçado muito nos seus estudos de japonês ultimamente, né, Leo?",
              },
              {
                en: "Muito obrigado! Dias de semana são corridos com o trabalho, já nos fins de semana eu tenho tempo, então reviso aqui no café.",
              },
              {
                en: "Que ótimo. A gramática às vezes parece difícil, mas mesmo assim, se você continuar todo dia, com certeza vai fixar!",
              },
            ],
            punchline:
              "No sábado seguinte, às 9h58 da manhã, Leo finalmente garantiu duas tortas quentinhas de castanha — provando que a resiliência de それでも sempre vence.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "mesmo que ~, embora ~",
        note: "Vて + も; adj. い くても; adj. な/N でも",
      },
      {
        meaning: "mesmo tendo ~, apesar de ~ (frustração / surpresa)",
        note: "Substantivos e adj. な levam なのに; nunca seguido de ordens",
      },
      {
        meaning: "mesmo assim, ainda assim, apesar disso",
        note: "Começa uma nova frase com determinação resiliente",
      },
      {
        meaning: "por mais que ~, não importa quanto ~",
        note: "いくら食べても = por mais que eu coma",
      },
      {
        meaning: "com tanto esforço / especialmente (muito usado com のに!)",
        note: "せっかく来たのに！ = E olha que eu vim até aqui!",
      },
      {
        meaning: "dia de semana",
        note: "Contraste com 週末 (fim de semana)",
      },
      {
        meaning: "valor, mérito",
        note: "待つ価値がある = vale a pena esperar",
      },
      {
        meaning: "ser dominado, fixar (uma habilidade/conhecimento)",
        note: "毎日続ければ必ず身につく",
      },
      {
        meaning: "castanha",
        note: "Sabor icônico de confeitaria japonesa de outono (モンブラン / 栗のタルト)",
      },
      {
        meaning: "lamentável, que pena",
        note: "それは残念でしたね = Que pena!",
      },
    ],
    miniChecks: {
      "l52-check-noni-noun": {
        prompt: "Como se diz 'Mesmo hoje sendo domingo (日曜日), tenho que trabalhar!' com surpresa frustrada?",
        choices: [
          "今日は日曜日だのに、働かないといけません！",
          "今日は日曜日なのに、働かないといけません！",
          "今日は日曜日ので、働かないといけません！",
          "今日は日曜日ても、働かないといけません！",
        ],
        explanation:
          "Substantivos e adjetivos な levam なのに para 'mesmo sendo!' com frustração/surpresa: 日曜日なのに.",
      },
      "l52-check-temo-adj": {
        prompt: "Como se diz 'Mesmo que esteja frio (寒い), vou ao parque'?",
        choices: [
          "寒いでも、公園へ行きます。",
          "寒くても、公園へ行きます。",
          "寒いのに、公園へ行きます。",
          "寒かったも、公園へ行きます。",
        ],
        explanation: "Adjetivos い tiram い e adicionam くても: 寒い → 寒くても.",
      },
      "l52-check-ikura": {
        prompt:
          "Preencha a lacuna: ___ 説明しても、彼はわかってくれませんでした ('Por mais que eu explicasse, ele não queria entender').",
        choices: ["もし", "いくら", "せっかく", "それでも"],
        explanation: "いくら〜ても é o padrão fixo para 'por mais que ~'.",
      },
      "l52-check-soredemo": {
        prompt:
          "Escolha o melhor início de frase: 何度も失敗しました。___、諦めませんでした ('Falhei muitas vezes. Mesmo assim, não desisti').",
        choices: ["のに", "ても", "それでも", "ながら"],
        explanation:
          "それでも ('Mesmo assim / Ainda assim') inicia uma nova frase expressando resiliência apesar do obstáculo.",
      },
    },
    takeaway:
      "Diferencie suas concessões com clareza: use 〜ても / 〜でも para 'mesmo que / por mais que' hipotético ou calmo (いくら〜ても), use 〜のに (なのに para substantivos e adjetivos な) quando a realidade bate de frente com as expectativas de forma frustrante (せっかく並んだのに！), use それでも para começar uma frase resiliente de 'Mesmo assim...' e combine は〜が、…は〜 contrastivo para comparações equilibradas lado a lado.",
    practiceTools: [
      {
        action: "Compare orações com ても, のに e それでも",
        reason: "Veja como cada marcador de concessão muda o tom emocional da frase.",
      },
      {
        action: "Pratique advérbios e palavras de contraste do N4",
        reason: "Treine palavras valiosas de N4 como せっかく, それでも, 平日 e 価値.",
      },
    ],
  },
};

export const WRAP_UPS_50_52 = {
  "conditionals-to-and-ba":
    "〜と costuma expressar uma consequência automática ou uma sequência confiável, como uma direção. 〜ば expressa uma condição hipotética ou geral; sua forma depende da palavra anterior. 〜場合は significa 'no caso de' e é comum em instruções formais.",
  "conditionals-tara-and-nara":
    "Adicione ら à forma do passado simples para formar 〜たら, que pode significar 'se', 'quando' ou 'assim que' dependendo do contexto. 〜なら reage a uma situação ou informação como premissa. 〜たらどう oferece uma sugestão, enquanto 〜たらいいですか pede conselho.",
  "even-if-temo-noni":
    "〜ても / 〜でも expressa 'mesmo que' ou 'embora'. 〜のに costuma destacar um contraste com uma expectativa; substantivos e adjetivos な usam なのに. それでも inicia uma declaração significando 'mesmo assim', e o は contrastivo pode distinguir dois tópicos.",
};

export const MEDIA_50_52 = {
  "conditionals-to-and-ba.hero": {
    alt: "Leo aperta um botão de máquina de vendas enquanto sai sopa quente de milho e Mika aponta para o leitor de cartão da estação",
    caption:
      "Aperte o botão e a sopa sai (と), imagine mais prática (ば) ou siga o procedimento de emergência (場合は).",
  },
  "conditionals-to-and-ba.section.automatic-to": {
    alt: "Uma máquina de vendas despeja um copo de sopa",
    caption: "Lente 1: Causa e Efeito Automáticos, Natureza e Direções — 〜と",
  },
  "conditionals-to-and-ba.section.hypothetical-ba": {
    alt: "Um estudante estuda em um café enquanto pensa no futuro",
    caption: "Lente 2: Hipóteses Gerais e 'Se Ao Menos' — 〜ば",
  },
  "conditionals-to-and-ba.section.formal-baai-wa": {
    alt: "Funcionários realizam um treinamento de segurança em uma plataforma de estação",
    caption: "Lente 3: Cenários Oficiais e Específicos — 〜場合は ('No Caso de')",
  },
  "conditionals-to-and-ba.section.vending-machine-and-office-manual": {
    alt: "Um homem aproveita sopa quente ao lado de equipamentos de segurança em uma estação",
    caption: "Sopa Quente de Milho e Lendo Placas da Estação Como Um Profissional",
  },

  "conditionals-tara-and-nara.hero": {
    alt: "Leo e Mika olhando um mapa de rotas no celular em uma plataforma de estação em Tóquio enquanto um trem chega",
    caption: "〜たら flexível para 'assim que chegarmos lá' e 〜なら contextual para 'se esse for o plano'.",
  },
  "conditionals-tara-and-nara.section.all-purpose-tara": {
    alt: "Um jovem caminha ao ar livre depois da chuva",
    caption: "O Campeão Multiuso: 〜たら ('Se / Quando / Assim Que')",
  },
  "conditionals-tara-and-nara.section.contextual-nara": {
    alt: "Dois amigos conversam sobre uma estação termal nas montanhas",
    caption: "Reagindo ao Contexto: 〜なら ('Se For Esse o Caso / Falando Em...')",
  },
  "conditionals-tara-and-nara.section.advice-tara-dou-and-tara-ii": {
    alt: "Dois amigos conversam tomando café em uma cafeteria",
    caption: "Dando Sugestões (〜たらどう) e Pedindo Conselhos (〜たらいいですか)",
  },
  "conditionals-tara-and-nara.section.weekend-trip-planning-scene": {
    alt: "Amigos estudam um mapa enquanto planejam uma viagem",
    caption: "Planejando o Jantar e Um Bate-Volta a Hakone Com Mika",
  },

  "even-if-temo-noni.hero": {
    alt: "Leo segurando um guarda-chuva transparente na chuva olhando desolado para uma vitrine vazia de tortas em uma confeitaria enquanto Mika sorri com simpatia",
    caption: "Mesmo que eu espere (待っても), mesmo tendo esperado! (待ったのに) e o resiliente それでも.",
  },
  "even-if-temo-noni.section.concession-temo": {
    alt: "Um jovem caminha na chuva sob um guarda-chuva",
    caption: "Mesmo Que / Embora (Concessão Calma): 〜ても (〜でも)",
  },
  "even-if-temo-noni.section.frustrated-contrast-noni": {
    alt: "Um cliente decepcionado olha para uma vitrine vazia de doces",
    caption: "Apesar de / Mesmo Tendo! (Surpresa, Arrependimento e Frustração): 〜のに",
  },
  "even-if-temo-noni.section.soredemo-and-parallel-wa-ga": {
    alt: "Dois amigos caminham alegremente sob um guarda-chuva",
    caption: "'Mesmo Assim' Resiliente (それでも) e Contraste Paralelo (〜は〜が、〜は〜)",
  },
  "even-if-temo-noni.section.sold-out-chestnut-tart": {
    alt: "Dois amigos admiram uma torta de castanha em uma confeitaria",
    caption: "A Grande Decepção da Torta de Castanha (E a Volta Por Cima)",
  },
};

export const META_50_52 = {
  "conditionals-to-and-ba": {
    title: "Condicionais Parte 1: と Automático, ば Hipotético e 場合は",
    subtitle: "Causa e efeito naturais com と, hipóteses gerais com ば e o formal 'no caso de' 場合は",
    summary:
      "Lidar com uma máquina de vendas curiosa em Tóquio e placas de evacuação de emergência mostra por que resultados automáticos usam と, regras gerais de 'se' usam ば e instruções oficiais usam 場合は.",
    focusPoints: [
      "Consequência automática e direções: 〜と",
      "Conjugação e uso de condição hipotética: 〜ば",
      "No caso / na hipótese de: 〜場合は",
    ],
  },
  "conditionals-tara-and-nara": {
    title: "Condicionais Parte 2: たら Flexível e なら Contextual",
    subtitle: "たら multiuso, なら que retoma o assunto, dar sugestões (たらどう) e pedir conselhos (たらいいですか)",
    summary:
      "Planejar o jantar e baldeações de trem com Mika revela por que たら é o canivete suíço cotidiano de 'se/quando', como なら reage ao que alguém acabou de dizer e como たらどう / たらいいですか lidam com conselhos.",
    focusPoints: [
      "'Se / quando' situacional e temporal: 〜たら",
      "Resposta contextual 'se for esse o caso': 〜なら",
      "Conselhos e pedidos de orientação: 〜たらどう e 〜たらいいですか",
    ],
  },
  "even-if-temo-noni": {
    title: "Mesmo Que e Apesar de Tudo (ても・のに・それでも)",
    subtitle: "Concessão com ても, surpresa frustrada com のに, それでも resiliente e は〜が…は contrastivo",
    summary:
      "Esperar na fila na chuva por uma torta sazonal esgotada ensina a Leo a diferença emocional entre 'mesmo que eu espere' (ても), 'mesmo tendo esperado!' (のに) e 'mesmo assim, eu volto' (それでも).",
    focusPoints: [
      "Mesmo que / embora: 〜ても",
      "Contraste inesperado ou frustrado: 〜のに",
      "'Mesmo assim' resiliente (それでも) e contraste paralelo (は〜が…は)",
    ],
  },
};
