// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 71–72:
 * - passive-voice-n4
 * - causative-and-causative-passive-n4
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_71_72 = {
  "passive-voice-n4": {
    status: "draft",
    hook: {
      setting: "18h20 · Descendo de um trem lotado da Linha Chūō direto para um temporal repentino sem guarda-chuva",
      text: "Leo acabou de sobreviver à dobradinha definitiva de azar em Tóquio: no trem lotado, alguém pisou no tênis dele (`足を踏まれた`), e no segundo em que saiu da Estação de Kichijōji, tomou chuva (`雨に降られた`)! Espere — em português dá para dizer 'Meu pé foi pisado', mas você NUNCA diria 'Eu fui chovido pela chuva'! Bem-vindo à **Voz Passiva Japonesa (`受身形`)**: além de lidar com passivas diretas limpas ('fui elogiado pelo meu chefe' — `部長にほめられた`, 'é feito no Japão' — `日本で作られている`), ela também move a famosa **passiva adversativa ('de sofrimento')** do Japão para desabafar sempre que a vida lhe causa um pequeno contratempo!",
    },
    sections: {
      "passive-conjugation": {
        heading: "Construindo a Forma Passiva (受身形) nos Três Grupos de Verbos",
        blocks: [
          {
            paragraphs: [
              "Boas notícias primeiro: assim como os verbos na forma potencial, **todo e qualquer verbo na passiva vira um verbo Ichidan regular** (`ほめられる` → `ほめられます / ほめられた`)! E você JÁ conhece o radical, porque ele usa exatamente a mesma **coluna `-a`** da forma `ない`!",
              "Aprenda as três receitas limpas:\n1. **Verbos Godan**: mude o **`-u` final para a coluna `-a`** + **`れる`**! (E, assim como na forma `ない`, o **`う`** isolado muda para **`わ`**!)\n   • `ほめる` é Ichidan; exemplos Godan: `叱る` (dar bronca) → **`叱られる`**, `踏む` (pisar) → **`踏まれる`**, `降る` (chover/cair chuva) → **`降られる`**, `書く` (escrever) → **`書かれる`**, `使う` (usar) → **`使われる`**!\n2. **Verbos Ichidan**: retire `る`, adicione **`られる`**! (Idêntica na forma ao potencial Ichidan — o contexto e a partícula `に` sempre deixam 100% claro!)\n   • `ほめる` (elogiar) → **`ほめられる`**, `食べる` (comer) → **`食べられる`**, `見る` (ver) → **`見られる`**.\n3. **Verbos irregulares**:\n   • `する` → **`される`** (`招待される` — ser convidado!)\n   • `来る (くる)` → **`来られる (こられる)`**.",
              "Lembre-se da **partícula nº 1 das frases passivas**: a pessoa ou coisa que *fez* a ação contra você é SEMPRE marcada com **`に`** ('por ~'): **`部長にほめられました`** ('Fui elogiado *pelo* Buchō!'), **`知らない人に足を踏まれました`** ('Tive o pé pisado *por* um desconhecido!').",
            ],
          },
          {
            title: "Passivas Diretas ('Foi Elogiado / Construído / Convidado') Com に",
            items: [
              {
                en: "Minha apresentação foi bem, e fui elogiado pelo Buchō!",
                literal: "Apresentação indo-bem, gerente-por foi-elogiado!",
              },
              {
                en: "Este templo foi construído há trezentos anos.",
                literal: "Este templo quanto-a, 300-anos-atrás-em foi-construído.",
                note: "Quando quem construiu não é citado, a passiva brilha em história e pontos turísticos!",
              },
              {
                en: "Fui convidado para o casamento de um amigo na semana que vem.",
                literal: "Próxima-semana, amigo-de casamento-para foi-convidado.",
                note: "Irregular する → される (招待される).",
              },
              {
                en: "Este livro é lido por pessoas do mundo inteiro.",
                literal: "Este livro mundo-todo-de pessoas-por está-sendo-lido.",
              },
            ],
          },
        ],
      },
      "suffering-passive": {
        heading: "A Famosa 'Passiva de Sofrimento' do Japão: 雨に降られた & 足を踏まれた",
        blocks: [
          {
            paragraphs: [
              "Agora conheça a peculiaridade que faz todo estudante de japonês sorrir assim que entende! Em japonês, você pode transformar **ATÉ VERBOS INTRANSITIVOS** como `降る` (cair chuva), `泣く` (chorar) ou `来る` (vir) na **voz passiva** para expressar **'Aff, isso aconteceu comigo e foi super inconveniente!'**",
              "Veja estas joias clássicas do trajeto diário em Tóquio e do cotidiano:\n• **`帰り道、急に雨に降られて濡れてしまいました`** ('No caminho de volta para casa, fui pego por uma chuva repentina e fiquei encharcado!' — literalmente: *Fui chovido pela chuva!*)\n• **`満員電車で足を踏まれました`** ('Pisaram no meu pé no trem lotado!')\n• **`もちにケーキを食べられてしまった！`** ('A Mochi comeu o meu bolo!!' — repare como **`ケーキを`** continua marcado com `を`, enquanto a culpada `もち` recebe `に`!)\n• **`夜中に隣の人に騒がれて、眠れなかった`** ('O vizinho do lado fez barulho no meio da noite e estragou meu sono!').",
              "Por que o japonês ama tanto a passiva de sofrimento? Porque o japonês prefere manter **VOCÊ (quem fala)** como tópico consistente da própria história! Em vez de ficar pulando de sujeito ('A chuva caiu. Aí eu me molhei. Aí um desconhecido pisou em mim'), você mantém **'eu'** no centro da história inteira: 'Tomei chuva, levei pisão no pé e finalmente cheguei em casa!'",
            ],
          },
          {
            title: "Use に (Não を!) para o Culpado / Agente em uma Frase Passiva!",
            wrong: {
              literal: "Marcar o agente com を em vez de に inverte o sentido de trás para frente!",
            },
            right: {
              en: "Fui mordido por um cachorro. Meu irmão mais novo usou meu notebook sem eu querer.",
            },
            explanation:
              "Em frases passivas, a vítima/receptor fica com は (ou が), o agente/culpado SEMPRE recebe に (犬に, 弟に), e qualquer objeto pertencente à vítima mantém を (パソコンを使われた).",
          },
          {
            title: "Passiva Direta vs. Passiva de Sofrimento",
            body: "• **Passiva Direta**: `[Receptor] は [Agente] に [V-passivo]` (`部長にほめられた`, `友達に招待された`)\n• **Passiva de Sofrimento (Posse)**: `(私は) [Agente] に [Minha Coisa] を [V-passivo]` (`知らない人に足を踏まれた`, `もちにケーキを食べられた`)\n• **Passiva de Sofrimento (Intransitivo)**: `(私は) [Evento] に [V-passivo]` (`雨に降られた` — tomei chuva!)",
          },
        ],
      },
      "passive-for-created-works": {
        heading: "Detalhe Bônus do N4: Usando によって para Criadores e Inventores Famosos",
        blocks: [
          {
            paragraphs: [
              "Em museus, guias turísticos e resumos históricos, você vai notar com frequência **`によって`** ('por [criador/inventor]') substituindo **`に`** ao falar de **livros, pinturas, edifícios ou invenções**: **`この小説は夏目漱石によって書かれました`** ('Este romance foi escrito por Natsume Sōseki'), **`この橋は百年前に建てられました`** ('Esta ponte foi construída há cem anos'). Conhecer tanto o **`に`** do dia a dia quanto o **`によって`** histórico faz você ler placas de museus em Tóquio com facilidade!",
            ],
          },
        ],
      },
      "chuo-line-rain-story": {
        heading: "Sobrevivendo ao Horário de Pico na Linha Chūō e ao Temporal",
        blocks: [
          {
            paragraphs: [
              "Seque-se com Leo no Kissaten Kohaku depois de uma volta para casa comicamente azarada — ouvindo passivas diretas (`ほめられた`, `招待された`) e passivas de sofrimento (`踏まれた`, `降られた`, `食べられた`) irem e virem com total naturalidade.",
              "Antes de ler o relato tragicômico do trajeto de Leo, esclareça a **dúvida nº 1 de iniciantes sobre verbos passivos**: *'Espera — para verbos Ichidan como `食べる` e `見る`, a passiva (`食べられる`, `見られる`) fica 100% IDÊNTICA à forma potencial (`食べられる` = conseguir comer, `見られる` = conseguir ver)! Como raios eu diferencio as duas?!'* Fácil — olhe para as **partículas** e o **contexto**!\n• **Potencial (`conseguir fazer`)** marca a coisa com **`が`** e NÃO tem agente marcado com `に`: **`私は納豆が食べられます`** ('Eu consigo comer natto!').\n• **Passiva (`ser feito a alguém`)** marca o agente/culpado com **`に`**: **`もちにケーキを食べられました`** ('Meu bolo foi comido pela Mochi!').",
              "Repare também em como a voz passiva funciona com naturalidade em notícias, guias e descrições cotidianas em japonês quando o agente é desconhecido ou irrelevante — como **`このお寺は三百年前に建てられました`** ('Este templo foi construído há 300 anos'), **`日本語は世界中で勉強されています`** ('Japonês é estudado no mundo inteiro') ou **`この公園は多くの人に愛されています`** ('Este parque é amado por muitas pessoas'). Assim que você ficar confortável tanto com as passivas diretas quanto com a expressiva passiva de sofrimento do Japão, um mundo inteiro de narrativas autênticas em japonês se abre na hora! Lembre-se da nossa checagem rápida em dois passos sempre que montar uma frase passiva: primeiro, mude o Godan `-u` para `-a` + `れる` (ou Ichidan `る` → `られる`, `する` → `される`, `来る` → `こられる`); segundo, marque a pessoa ou força que realiza a ação com **`に`** (ou **`によって`** para criadores e autores famosos), mantendo **`を`** em qualquer posse afetada como `足を踏まれた` ou `ケーキを食べられた`. Com esses dois hábitos firmes, você vai lidar com trens lotados, placas de museu e elogios no trabalho com naturalidade!",
            ],
          },
          {
            title: "Os Vinte Minutos Mais Azarados de Trajeto",
            location: "Kissaten Kohaku · 18h30",
            lines: [
              {
                en: "Nossa, Leo, você está encharcado até os ossos! O que foi que aconteceu?",
              },
              {
                en: "Escuta só! No trem lotado um desconhecido pisou no meu pé, E quando saí da estação de repente tomei chuva — hoje foi terrível!",
              },
              {
                en: "Haha, que maré de azar! Mas acabei de ouvir do Sato-san — parece que você foi elogiado pelo Buchō na reunião!",
              },
              {
                en: "Ah, sim! Aí comprei bolo no caminho de volta… espera, o bolo que deixei na mesa — a Mochi pode ter acabado de lamber um pedacinho dele!",
              },
            ],
            punchline:
              "Mochi estava sentada ao lado da caixa do bolo com um pontinho minúsculo de chantilly no focinho — 100% pega no flagra.",
          },
          {
            title: "Lendo uma Placa Histórica em Inokashira",
            location: "Parque Inokashira · Na Manhã Ensolarada Seguinte",
            lines: [
              {
                en: "Ei Mika, eu consigo ler esta placa do parque! Diz: 'Este parque foi inaugurado há mais de cem anos e até hoje é amado por muitas pessoas!'",
              },
              {
                en: "Uau, você está lendo formas passivas super fluente! Aliás, no mês que vem fui convidada para o casamento da minha prima. Quer ir à festinha depois também, Leo?",
              },
              {
                en: "Sério mesmo? Com certeza quero ir! Dessa vez vamos torcer para não tomarmos chuva!",
              },
            ],
            punchline:
              "De trens lotados a placas históricas de parques, a voz passiva japonesa acabou de destravar uma nova camada inteira de expressão.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "voz passiva",
        note: "Godan -aれる; Ichidan -られる; する → される; 来る → こられる",
      },
      {
        meaning: "tomar chuva, ser pego pela chuva (passiva de sofrimento)",
        note: "A passiva adversativa clássica nº 1 do Japão!",
      },
      {
        meaning: "ter o pé pisado",
        note: "A parte do corpo afetada mantém を; o culpado recebe に",
      },
      {
        meaning: "elogiar / ser elogiado",
        note: "部長にほめられました",
      },
      {
        meaning: "dar bronca, repreender / levar bronca",
        note: "Godan る → 叱られる",
      },
      {
        meaning: "convidar / ser convidado (evento formal)",
        note: "結婚式に招待された",
      },
      {
        meaning: "trem lotado no horário de pico",
        note: "満員 (lotação máxima) + 電車 (trem)",
      },
      {
        meaning: "terrível, desastroso, péssimo (dia/experiência)",
        note: "今日は散々だった = Hoje foi difícil!",
      },
      {
        meaning: "infortúnio, maré de azar",
        note: "それは災難だったね = Que azar, hein!",
      },
      {
        meaning: "por [criador / autor / inventor]",
        note: "Usado em passivas formais para obras criadas",
      },
    ],
    miniChecks: {
      "l71-check-godan-pass": {
        prompt: "Qual é a forma passiva do verbo Godan 踏む (ふむ — 'pisar')?",
        choices: ["踏めれる", "踏まれる", "踏られる", "踏みれる"],
        explanation: "Verbos Godan mudam o -u final para a coluna -a + れる: 踏む (mu) → 踏まれる (mareru).",
      },
      "l71-check-rain": {
        prompt:
          "Como você diz naturalmente 'Fui pego pela chuva no caminho de volta para casa' usando a passiva de sofrimento?",
        choices: [
          "帰り道、雨を降られました。",
          "帰り道、雨に降られました。",
          "帰り道、雨で降られました。",
          "帰り道、雨が降りましたられました。",
        ],
        explanation: "Em frases passivas, o agente/causa (雨) é sempre marcado com に: 雨に降られました.",
      },
      "l71-check-suru-pass": {
        prompt: "Como você diz 'Fui convidado (招待する) para a festa'?",
        choices: [
          "パーティーに招待しられました。",
          "パーティーに招待されました。",
          "パーティーに招待すられました。",
          "パーティーに招待せられました。",
        ],
        explanation: "O irregular する vira される na voz passiva: 招待されました.",
      },
      "l71-check-possessed": {
        prompt: "Qual frase diz corretamente 'Minha irmã mais nova comeu o meu bolo'?",
        choices: [
          "妹をケーキに食べられました。",
          "妹にケーキを食べられました。",
          "妹がケーキに食べられました。",
          "妹にケーキが食べられました。",
        ],
        explanation: "A culpada recebe に (妹に) e o objeto afetado mantém を (ケーキを): 妹にケーキを食べられました.",
      },
    },
    takeaway:
      "Construa verbos passivos em japonês com clareza (Godan -aれる, Ichidan -られる, する→される, 来る→こられる, marcando o agente com に) para lidar tanto com passivas diretas (部長にほめられた, 招待された) quanto com a expressiva passiva de sofrimento do Japão (雨に降られた, 足を踏まれた) sempre que a vida lhe pregar uma peça — usando によって para criadores e autores históricos, e diferenciando instantaneamente a passiva Ichidan do potencial ao localizar a partícula に do agente toda vez que você ler ou ouvir japonês.",
    practiceTools: [
      {
        action: "Treine a Forma Passiva em todos os grupos de verbos",
        reason: "Pratique Godan -aれる e Ichidan -られる até fluírem automaticamente.",
      },
      {
        action: "Inspecione as partículas passivas に e を em contexto",
        reason: "Veja como passivas diretas e de sofrimento organizam frases reais em japonês.",
      },
    ],
  },

  "causative-and-causative-passive-n4": {
    status: "draft",
    hook: {
      setting:
        "11h15 · Um parque de churrasco à beira do rio na zona oeste de Tóquio, onde Leo se voluntariou para ajudar a organizar o passeio da empresa",
      text: "Se voluntariar para o churrasco de verão da empresa coloca Leo nos DOIS lados da **Forma Causativa (`使役形`)** do japonês em uma única tarde! Primeiro, ele pede educadamente ao Buchō Takahashi: **`私に準備をさせてください`** ('Por favor, **deixe** que eu cuide da preparação!'). Dez minutos depois, Sato-san alegremente o faz carregar um saco de dez quilos de carvão morro acima, deixando Leo resmungando para Mika: **`重い炭を運ばせられたよ！`** ('**Me fizeram** carregar carvão pesado!'). Hoje dominamos todos os três passos com clareza: **Causativa (`させる` — fazer vs. deixar)**, permissão polida **`〜させてください`** e **Causativa-Passiva (`させられる` — ser obrigado a fazer)**!",
    },
    sections: {
      "causative-conjugation": {
        heading: "Fazer vs. Deixar: Construindo a Forma Causativa (させる / せる)",
        blocks: [
          {
            paragraphs: [
              "Assim como os verbos passivos, **todo verbo causativo vira um verbo Ichidan regular** (`食べさせる` → `食べさせます / 食べさせた`) e usa exatamente a mesma **coluna `-a`** para verbos Godan!",
              "Aprenda as três receitas limpas:\n1. **Verbos Godan**: mude o **`-u` final para `-a`** (**`う` isolado → `わ`**) + **`せる`**!\n   • `行く` → **`行かせる`**, `飲む` → **`飲ませる`**, `運ぶ` → **`運ばせる`**, `買う` → **`買わせる`**, `待つ` → **`待たせる`** (`お待たせしました！` — 'Desculpe fazê-lo esperar!' Você já ouviu isso em todo lugar!).\n2. **Verbos Ichidan**: retire `る`, adicione **`させる`**!\n   • `食べる` → **`食べさせる`**, `見る` → **`見させる`**, `休む` é Godan (`休ませる`); `寝る` → **`寝させる`**.\n3. **Verbos irregulares**:\n   • `する` → **`させる`** (`勉強させる`)\n   • `来る (くる)` → **`来させる (こさせる)`**.",
              "Agora vai a sacada mais legal: o **MESMO verbo causativo significa tanto 'FAZER alguém fazer' QUANTO 'DEIXAR alguém fazer'!** O contexto diz qual é — e fique de olho nas partículas:\n• Com um **verbo transitivo** (já tem `を`), a pessoa que você faz/deixa agir recebe **`に`**: **`母は弟に野菜を食べさせた`** ('Minha mãe *fez* meu irmão mais novo comer legumes'), **`部長は私に休みを取らせてくれた`** ('O Buchō gentilmente me *deixou* tirar um dia de folga!').\n• Com um **verbo intransitivo** (sem `を`), **`を`** tende a significar *fazer* (`子供を泣かせた` — fez a criança chorar), enquanto **`に`** tende a significar *deixar* (`子供に自由に遊ばせた` — deixou a criança brincar livremente)!",
            ],
          },
          {
            title: "Fazendo e Deixando Com a Forma Causativa",
            items: [
              {
                en: "Desculpe fazê-lo esperar! Vamos começar agora mesmo.",
                literal: "Honorificamente fiz-esperar! Imediatamente vamos-começar.",
                note: "Cumprimento cotidiano em Tóquio construído diretamente de 待つ → 待たせる!",
              },
              {
                en: "Minha mãe faz meu irmão mais novo limpar o quarto todos os dias.",
                literal: "Mãe todo-dia, irmão-mais-novo-a quarto limpar-faz.",
              },
              {
                en: "O Buchō gentilmente me deixou escolher o meu projeto favorito!",
                literal: "Gerente mim-a favorito projeto escolher-deixou-para-mim.",
                note: "Adicionar てくれる deixa o 'gentilmente me DEIXOU fazer ~' cristalino!",
              },
            ],
          },
        ],
      },
      "polite-permission-sasete-kudasai": {
        heading: "Permissão Polida e Proativa: 〜させてください / 〜させていただけませんか",
        blocks: [
          {
            paragraphs: [
              "Aqui está a frase mais útil do mundo real — no escritório e no dia a dia — de todo o capítulo de causativa: coloque a causativa na **forma `て` + `ください`** (ou a versão extra-polida **`ていただけませんか`**) para dizer **'Por favor, deixe-me fazer V!'**",
              "• **`私にやらせてください！`** ('Por favor, deixe que eu faça!')\n• **`少し考えさせてください`** ('Por favor, deixe-me pensar um pouco sobre isso!')\n• **`今日は少し早めに帰らせていただけませんか`** ('Você poderia gentilmente me deixar ir para casa um pouco mais cedo hoje?')\n• **`自己紹介をさせてください`** ('Por favor, permita-me me apresentar!')",
              "Repare por que **`〜させてください`** soa dez vezes mais gentil e profissional no Japão do que um simples `帰ってもいいですか`! Ele coloca você em posição humilde pedindo a permissão generosa de quem ouve — virando uma arma secreta em escritórios, entrevistas e conversas polidas!",
            ],
          },
          {
            title:
              "Não Use Causativa Diretamente com Chefes como 'Fazer Você Fazer' — Use 〜させてください para 'Deixe-ME Fazer'!",
            wrong: {
              literal: "Soa como 'Eu vou FORÇAR o gerente de departamento a ler este material!'",
            },
            right: {
              en: "Vou pedir gentilmente que o Buchō leia este material. (Ou: Por favor, deixe-me explicar.)",
            },
            explanation:
              "A causativa 'fazer alguém fazer' é estritamente de cima para baixo (pai→filho, chefe→equipe). Com superiores, use a causativa APENAS para pedir permissão para SI MESMO: 〜させてください ('Por favor, deixe-me...').",
          },
        ],
      },
      "causative-passive-saserareru": {
        heading: "Ser Obrigado a Fazer Algo: Causativa-Passiva (させられる / される)",
        blocks: [
          {
            paragraphs: [
              "Agora combine a Lição 71 (**Passiva**) + Lição 72 (**Causativa**) em uma potência hilária e expressiva: **Causativa-Passiva (`使役受身形`)** = **'ser OBRIGADO / FORÇADO a fazer V (contra a sua vontade!)'**!",
              "A formação é super lógica — literalmente pegue a causativa (`食べさせる`, `運ばせる`) e transforme ISSO em passiva (`食べさせられる`, `運ばせられる`)! Melhor ainda, para a **maioria dos verbos Godan** (exceto verbos terminados em `-す`!), falantes nativos quase sempre usam uma **forma curta elegante: coluna `-a` + `される`**!\n• **Ichidan**: retire `る` + **`させられる`** (`食べる` → **`食べさせられる`** — ser obrigado a comer)\n• **Irregular**: `する` → **`させられる`** (`残業させられた` — foi obrigado a fazer hora extra!), `来る` → **`来させられる (こさせられる)`**\n• **Godan (forma curta!)**: coluna `-a` + **`される`** (`待つ` → **`待たされる`** — ser obrigado a esperar!, `運ぶ` → **`運ばされる`** — ser obrigado a carregar!, `飲む` → **`飲まされる`** — ser obrigado a beber!, `買う` → **`買わされる`** — ser obrigado a comprar!). *(Verbos Godan em `-す` como `話す` mantêm a forma completa **`話させられる`** para não repetir `ささ`!)*",
              "Ouça como isso captura vividamente todo resmungo relutante da vida: **`一時間も待たされたよ！`** ('Me fizeram esperar uma hora inteira!'), **`子供のころ、毎日ピアノを練習させられた`** ('Quando eu era criança, me faziam praticar piano todos os dias!').",
            ],
          },
          {
            title: "Polido 〜させてください & Causativa-Passiva Relutante (〜させられる)",
            items: [
              {
                en: "Com licença, você poderia por favor me deixar pensar sobre isso um pouquinho?",
                literal: "Com-licença, um-pouco pensar-deixar-poderia-eu-receber?",
              },
              {
                en: "Quando eu era criança, minha mãe me obrigava a comer pimentão verde que eu detestava.",
                literal: "Criança-de época, mãe-por detestado pimentão fui-feito-comer.",
              },
              {
                en: "Como era uma loja popular, nos fizeram esperar do lado de fora por uma hora inteira!",
                literal: "Popular loja-era-porque, fora-em 1-hora-até fui-feito-esperar!",
                note: "Causativa-passiva curta Godan: 待たせられる → 待たされる!",
              },
            ],
          },
          {
            title: "Cola da Família Causativa",
            body: "• **Fazer / Deixar**: Godan `-aせる`, Ichidan `-させる`, `する→させる`, `来る→こさせる`\n• **Polido 'Por favor, deixe-me'**: `〜させてください` / `〜させていただけませんか`\n• **Ser obrigado a (relutante)**: Ichidan `-させられる`, `する→させられる`, Godan curto **`-aされる`** (`待たされる`, `運ばされる`)",
          },
        ],
      },
      "office-summer-bbq-scene": {
        heading: "Sobrevivendo ao Churrasco de Verão da Empresa",
        blocks: [
          {
            paragraphs: [
              "Vá para o gramado de churrasco do Rio Tama com Leo, Buchō Takahashi, Sato-san e Mika — vendo `させてください`, `させてくれる` e `運ばされた` transformarem um passeio ensolarado da equipe em uma aula inesquecível de N4.",
              "Antes de o carvão acender, fixe um pequeno detalhe que deixa a conjugação da **Causativa-Passiva** 100% livre de estresse! Lembre-se por que os verbos Godan (exceto os em `-す`) adoram a forma curta elegante **`-aされる`** (`待たされる`, `運ばされる`, `買わされる`, `飲まされる`, `書かされる`, `行かされる`): dizer a forma completa `待たせられる` ou `運ばせられる` é totalmente gramatical, mas dá um nó na língua com tantas sílabas `せら` — então, na fala cotidiana, 95% dos falantes japoneses encurtam direto para **`待たされる`** e **`運ばされる`**! Apenas verbos Godan em **`-す`** (`話す` → `話させられる`, `出す` → `出させられる`) mantêm a forma completa para não tropeçarem em *hanasasareru*.",
              "E pare para apreciar como o polido **`〜させてください`** (e o extra-polido **`〜させていただけませんか`**) eleva seu japonês no trabalho da noite para o dia! Seja se voluntariando para uma tarefa (`ぜひ私にやらせてください！`), pedindo um momento para pensar (`少し考えさせてください`) ou solicitando sair mais cedo (`早めに帰らせていただけませんか`), pedir que alguém *deixe* você fazer algo é um dos hábitos mais respeitosos e proativos da cultura corporativa japonesa. Mantenha todas as três marchas da causativa bem separadas na cabeça — **`〜させる`** para 'fazer / deixar' (adicionando **`〜てくれる`** sempre que alguém gentilmente deixa você fazer algo!), **`〜させてください / 〜させていただけませんか`** para permissão polida e proativa, e **`〜させられる`** (Godan curto **`-aされる`**) para histórias relutantes de 'fui obrigado a fazer' — e você vai transitar com naturalidade por churrascos de verão, memórias de família e salas de reunião em Tóquio.",
            ],
          },
          {
            title: "Se Voluntariando para a Chapa",
            location: "Parque de Churrasco do Rio Tama · Manhã Ensolarada de Sábado",
            lines: [
              {
                en: "Bom dia, Buchō! Hoje, por favor, deixe mesmo comigo a tarefa do yakisoba!",
              },
              {
                en: "Uau, que confiável! Então deixo com você, Leo. Ah, vou pedir ao Sato para ajudar você a acender o fogo, tá?",
              },
              {
                en: "Deixa comigo! Leo, primeiro vamos levar este carvão até aquela mesa ali.",
              },
              {
                en: "S-sim! É mais pesado do que eu pensava…!",
              },
            ],
            punchline:
              "Leo se voluntariou para o yakisoba — e ganhou na hora um treino surpresa de braços carregando carvão.",
          },
          {
            title: "Relembrando o Churrasco Com Café Gelado",
            location: "Kissaten Kohaku · Domingo à Tarde",
            lines: [
              {
                en: "Como foi o churrasco da empresa ontem? Foi divertido?",
              },
              {
                en: "Foi super divertido! Embora no começo o Sato-san tenha me feito carregar dois sacos inteiros de carvão pesado e eu esteja todo dolorido!",
              },
              {
                en: "Ahaha! Mesmo assim, o Buchō deixou você preparar o yakisoba, né? Todo mundo disse que estava delicioso?",
              },
              {
                en: "Sim! Disseram 'Vamos pedir para o Leo de novo no ano que vem também.' No ano que vem espero que nos deixem fazer em uma estação um pouco mais fresca!",
              },
            ],
            punchline:
              "Causativa, o polido させてください e a causativa-passiva 運ばされた — tudo dominado em uma tarde ensolarada e esfumaçada de verão.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "forma causativa ('fazer / deixar alguém fazer ~')",
        note: "Godan -aせる; Ichidan -させる; する → させる; 来る → こさせる",
      },
      {
        meaning: "Por favor, deixe-me fazer ~",
        note: "Extra-polido: 〜させていただけませんか",
      },
      {
        meaning: "causativa-passiva ('ser obrigado/forçado a fazer ~')",
        note: "Forma curta Godan: -aされる (待たされる, 運ばされる)",
      },
      {
        meaning: "Desculpe fazê-lo esperar!",
        note: "Causativa polida de 待つ",
      },
      {
        meaning: "carvão",
        note: "Item clássico de churrasco",
      },
      {
        meaning: "acender o fogo (churrasqueira/fogueira)",
        note: "火 (fogo) + 起こし (acender/iniciar)",
      },
      {
        meaning: "dor muscular, músculos doloridos",
        note: "筋肉 (músculo) + 痛 (dor)",
      },
      {
        meaning: "confiável, seguro, reconfortante",
        note: "Ótimo elogio no trabalho!",
      },
      {
        meaning: "autoapresentação",
        note: "自己紹介をさせてください",
      },
      {
        meaning: "realizar, sediar (um evento)",
        note: "イベントを開催する",
      },
    ],
    miniChecks: {
      "l72-check-causative-godan": {
        prompt: "Qual é a forma causativa ('fazer/deixar beber') do verbo Godan 飲む (のむ)?",
        choices: ["飲ませる", "飲みさせる", "飲める", "飲まれる"],
        explanation: "Verbos Godan mudam o -u final para a coluna -a + せる: 飲む (mu) → 飲ませる (maseru).",
      },
      "l72-check-sasetekudasai": {
        prompt: "Como você diz educadamente 'Por favor, deixe-me pensar (考える — Ichidan) sobre isso um momento'?",
        choices: [
          "少し考えらせてください。",
          "少し考えさせてください。",
          "少し考えせてください。",
          "少し考えられてください。",
        ],
        explanation: "Verbos Ichidan retiram る e adicionam させる → forma て: 考えさせてください.",
      },
      "l72-check-caus-pass": {
        prompt:
          "Qual frase significa 'Me fizeram esperar (待つ) por duas horas' usando a causativa-passiva curta natural de Godan?",
        choices: [
          "二時間も待たせました！",
          "二時間も待たされました！",
          "二時間も待たれました！",
          "二時間も待てられました！",
        ],
        explanation:
          "A causativa-passiva curta de Godan muda para a coluna -a + される: 待つ → 待たされる → 待たされました!",
      },
      "l72-check-make-vs-let": {
        prompt:
          "O que faz 部長は私に休ませてくれました significar claramente 'gentilmente me DEIXOU descansar' (e não 'me forçou')?",
        choices: [
          "Porque 休む é um verbo irregular.",
          "Porque 〜てくれました expressa gratidão por um favor gentil ('gentilmente me deixou').",
          "Porque 部長 está marcado com に.",
          "Porque verbos causativos nunca significam 'fazer/forçar'.",
        ],
        explanation: "Combinar a causativa com 〜てくれる sinaliza permissão grata ('gentilmente me deixou fazer ~').",
      },
    },
    takeaway:
      "Domine todas as três marchas da causativa com clareza: construa 〜させる / 〜せる (Godan -aせる, Ichidan -させる) tanto para 'fazer' quanto para 'deixar' (usando 〜てくれる para o grato 'gentilmente me deixou'), peça permissão educada com 〜させてください / 〜させていただけませんか, e desabafe sobre tarefas relutantes com a causativa-passiva 〜させられる (Godan curto 〜aされる, mantendo o completo 〜させられる apenas em verbos em -す como 話させられる) — lembrando-se de nunca direcionar causativas de cima para baixo ('fazer você fazer') a chefes ou desconhecidos, e usando 〜させてください sempre que pedir educadamente para tomar a iniciativa no trabalho ou com amigos por Tóquio — seja na chapa de yakisoba ou apresentando novas ideias no escritório.",
    practiceTools: [
      {
        action: "Treine as formas Causativa e Causativa-Passiva",
        reason: "Pratique Godan -aせる / -aされる e Ichidan -させる / -させられる lado a lado.",
      },
      {
        action: "Compare tabelas verbais de passiva vs. causativa",
        reason: "Inspecione linhas completas de conjugação para verbos traiçoeiros como 待つ, 運ぶ, する e 来る.",
      },
    ],
  },
};

export const WRAP_UPS_71_72 = {
  "passive-voice-n4":
    "Forme a passiva com 〜れる para verbos Godan e 〜られる para verbos Ichidan; する vira される e 来る vira 来られる. O agente é normalmente marcado por に. O japonês também usa passivas indiretas para expressar ser afetado negativamente, como em 雨に降られた.",
  "causative-and-causative-passive-n4":
    "A causativa pode expressar fazer ou deixar alguém fazer algo: verbos Godan usam a coluna a mais せる e verbos Ichidan usam させる. 〜させてください pede permissão para agir. A causativa-passiva, como 食べさせられる, expressa ser obrigado a fazer algo.",
};

export const MEDIA_71_72 = {
  "passive-voice-n4.hero": {
    alt: "Leo desce de um trem lotado para um temporal repentino e olha o tênis encharcado na plataforma da estação",
    caption:
      "Alguém pisou no sapato dele (踏まれた), depois ele tomou chuva (降られた): a voz passiva pela perspectiva azarada de Leo.",
  },
  "passive-voice-n4.section.passive-conjugation": {
    alt: "Uma bicicleta ao lado de uma cerca consertada e uma oficina",
    caption: "Construindo a Forma Passiva (受身形) nos Três Grupos de Verbos",
  },
  "passive-voice-n4.section.suffering-passive": {
    alt: "Um jovem é pego por um temporal em uma rua movimentada",
    caption: "A Famosa 'Passiva de Sofrimento' do Japão: 雨に降られた & 足を踏まれた",
  },
  "passive-voice-n4.section.passive-for-created-works": {
    alt: "Um edifício imponente ao lado do retrato de um arquiteto",
    caption: "Detalhe Bônus do N4: Usando によって para Criadores e Inventores Famosos",
  },
  "passive-voice-n4.section.chuo-line-rain-story": {
    alt: "Um jovem anda em um trem lotado no horário de pico",
    caption: "Sobrevivendo ao Horário de Pico na Linha Chūō e ao Temporal",
  },

  "causative-and-causative-passive-n4.hero": {
    alt: "Leo carrega um saco pesado de carvão subindo uma encosta gramada enquanto colegas montam um churrasco de verão à beira do rio",
    caption: "Leo se voluntaria para ajudar (させてください), e depois é obrigado a carregar o carvão (させられる).",
  },
  "causative-and-causative-passive-n4.section.causative-conjugation": {
    alt: "Um supervisor conversa com um colega que prepara legumes",
    caption: "Fazer vs. Deixar: Construindo a Forma Causativa (させる / せる)",
  },
  "causative-and-causative-passive-n4.section.polite-permission-sasete-kudasai": {
    alt: "Um jovem se oferece para ajudar colegas ao ar livre",
    caption: "Permissão Polida e Proativa: 〜させてください / 〜させていただけませんか",
  },
  "causative-and-causative-passive-n4.section.causative-passive-saserareru": {
    alt: "Um jovem cuida de uma churrasqueira sob o olhar de um supervisor",
    caption: "Ser Obrigado a Fazer Algo: Causativa-Passiva (させられる / される)",
  },
  "causative-and-causative-passive-n4.section.office-summer-bbq-scene": {
    alt: "Colegas compartilham um churrasco ao ar livre",
    caption: "Sobrevivendo ao Churrasco de Verão da Empresa",
  },
};

export const META_71_72 = {
  "passive-voice-n4": {
    title: "Pego pela Chuva: Introdução à Voz Passiva (受身形)",
    subtitle:
      "Construindo a forma passiva (-られる / -される), passiva direta e a 'passiva de sofrimento' do dia a dia em japonês",
    summary:
      "Tomar chuva sem guarda-chuva (雨に降られた) e perder o assento na Linha Chūō apresentam a Leo os verbos passivos em japonês e por que o idioma os usa para contratempos pessoais.",
    focusPoints: [
      "Conjugação passiva nos verbos Ichidan, Godan e irregulares",
      "Passiva direta (ほめられる・作られる)",
      "Fundamentos da passiva adversativa / 'de sofrimento' (雨に降られた・踏まれた)",
    ],
  },
  "causative-and-causative-passive-n4": {
    title: "Fazer, Deixar e Ser Obrigado a Fazer (させる・させてください・させられる)",
    subtitle:
      "Conjugação causativa (fazer vs. deixar), permissão polida (させてください) e causativa-passiva (させられる)",
    summary:
      "Se voluntariar para organizar o churrasco de verão da empresa coloca Leo nos dois lados da causativa — pedindo educadamente 'deixe comigo' (させてください) e resmungando por ter sido obrigado a carregar carvão (運ばせられた).",
    focusPoints: [
      "Forma causativa (させる): 'fazer alguém fazer' vs. 'deixar alguém fazer'",
      "Pedido de permissão polido: 〜させてください",
      "Causativa-passiva (させられる): 'ser obrigado a fazer'",
    ],
  },
};
