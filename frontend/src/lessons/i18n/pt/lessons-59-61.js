// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 59–61:
 * - starting-continuing-finishing
 * - timing-tokoro-bakari-madeni
 * - while-during-aida-okini
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_59_61 = {
  "starting-continuing-finishing": {
    status: "draft",
    hook: {
      setting:
        "16h50 · Caminhando pela Nakamichi-dōri em Kichijōji quando o céu desaba de repente sem aviso",
      text: "Em um segundo Leo está admirando uma caneca de cerâmica na vitrine de uma loja; no segundo seguinte, pingos grossos de chuva *irrompem do nada* (**`雨が降り出した！`**). De volta ao Kissaten Kohaku, ele abre sua apostila de N4 (**`勉強し始める`**), continua lendo com firmeza por uma hora (**`読み続ける`**) e finalmente termina o capítulo inteiro (**`読み終わる`**)! O japonês acompanha o **ciclo de vida exato de qualquer ação** — início gradual, irrupção súbita, persistência contínua e conclusão completa — simplesmente encaixando **quatro verbos auxiliares curtinhos** direto na **raiz de `ます`** de qualquer verbo: **`始める`**, **`出す`**, **`続ける`** e **`終わる`**.",
    },
    sections: {
      "hajimeru-vs-dasu": {
        heading: "Começando Gradualmente (〜始める) vs. Irrompendo de Repente (〜出す)",
        blocks: [
          {
            paragraphs: [
              "Tanto **`V(raiz de ます) + 始める (はじめる)`** quanto **`V(raiz de ます) + 出す (だす)`** significam **'começar / iniciar a fazer V'**, mas pintam filmes completamente diferentes na sua cabeça!",
              "1. **`〜始める`** (verbo Ichidan) = **início normal, intencional ou gradual**!\n   • `去年の春から日本語を勉強し始めました` ('Comecei a estudar japonês na primavera passada.')\n   • `公園の桜が咲き始めました` ('As cerejeiras do parque começaram a florescer.')\n   • `そろそろ晩ご飯を作り始めよう` ('Vamos começar a fazer o jantar daqui a pouco.')\n2. **`〜出す`** (verbo Godan em `す`) = **irrupção SÚBITA, inesperada ou impulsiva!**\n   • **`急に雨が降り出しました！`** ('De repente começou a chover forte!')\n   • **`赤ちゃんが急に泣き出した`** ('O bebê desatou a chorar de repente!')\n   • **`その冗談を聞いて、みんな笑い出した！`** ('Ao ouvir aquela piada, todo mundo caiu na gargalhada!')\n   • **`もちが急に走り出した！`** ('Mochi saiu correndo de repente!')",
              "Percebeu o contraste? Você *nunca* diria `日本語を勉強し出した` para uma meta planejada de estudo (use `勉強し始めた`!), enquanto `急に笑い出した` ('cair na gargalhada!') e `雨が降り出した` ('a chuva desabou de repente!') capturam uma surpresa e energia que `始める` simplesmente não alcança! *(Bônus: `〜出す` também mantém seu sentido literal 'para fora' em compostos como `取り出す` 'tirar para fora' e `思い出す` 'lembrar / puxar uma memória para fora'!)*",
            ],
          },
          {
            title: "Inícios Graduais (〜始める) vs. Irrupções Súbitas (〜出す)",
            items: [
              {
                en: "Comecei a fazer aulas de piano no mês passado.",
                literal: "Mês-passado-desde piano aprender-comecei.",
                note: "Início planejado e intencional → 始める.",
              },
              {
                en: "No exato momento em que saí de casa, começou a chover de repente!",
                literal: "Casa saí-momento-em, chuva cair-irrompeu.",
                note: "Início súbito e inesperado → 出す!",
              },
              {
                en: "Ao ouvir a história engraçada de Leo, todo mundo caiu na gargalhada.",
                literal: "De-Leo engraçada história ouvindo, todos rir-irromperam.",
              },
              {
                en: "As folhas de outono finalmente começaram a ficar vermelhas, né!",
                literal: "Finalmente folhas-de-outono vermelho-tornar-começaram-né.",
              },
            ],
          },
        ],
      },
      "tsuzukeru-continuing": {
        heading: "Mantendo o Ritmo: V(raiz de ます) + 続ける (つづける)",
        blocks: [
          {
            paragraphs: [
              "Depois que uma ação engrena, como dizer **'continuar fazendo V / seguir fazendo V'** sem parar? Encaixe **`続ける`** (verbo Ichidan) direto na **raiz de `ます`**:",
              "• **`雨が三日間降り続けています`** ('Está chovendo sem parar há três dias seguidos!')\n• **`これからも日本語を勉強し続けたいです`** ('Quero continuar estudando japonês daqui para frente também!')\n• **`一時間ずっと歩き続けました`** ('Continuei andando sem parar por uma hora!')\n• **`どんなに難しくても、諦めずに挑戦し続けます`** ('Por mais difícil que seja, vou continuar me desafiando sem desistir!')",
              "Repare que **`〜続ける`** funciona perfeitamente tanto para **ação contínua sem interrupção** (`三時間走り続けた` — correu por 3 horas seguidas) quanto para **hábitos persistentes de longo prazo** (`五年間日記を書き続けている` — continua escrevendo um diário há cinco anos!).",
            ],
          },
          {
            title: "Não Coloque Forma て nem Forma de Dicionário Antes de 始める・続ける・終わる・出す!",
            wrong: {
              literal: "Os auxiliares de fase se ligam APENAS à raiz de ます (nunca à forma て nem à forma de dicionário).",
            },
            right: {
              en: "Terminei de ler o livro. Começou a chover de repente.",
            },
            explanation:
              "Todos os quatro auxiliares de fase (始める, 出す, 続ける, 終わる) se encaixam diretamente na raiz de ます do verbo: 読み終わる, 降り出す, 勉強し始める, 歩き続ける.",
          },
        ],
      },
      "owaru-finishing-completely": {
        heading: "Cruzando a Linha de Chegada: V(raiz de ます) + 終わる (おわる)",
        blocks: [
          {
            paragraphs: [
              "Por fim, quando uma ação cruza completamente a linha de chegada — o livro foi lido, o jantar foi comido, o relatório foi escrito — encaixe **`終わる`** (verbo Godan em `る`) na **raiz de `ます`**:",
              "• **`やっとレポートを書き終わりました！`** ('Finalmente terminei de escrever o relatório!')\n• **`その本を読み終わったら、貸してくれませんか`** ('Quando você terminar de ler esse livro, pode me emprestar?')\n• **`ご飯を食べ終わってから、お皿を片づけましょう`** ('Depois de terminar de comer, vamos recolher os pratos!')",
              "Comparação rápida com **`〜てしまう`** da Lição 54: **`全部食べ終わりました`** relata de forma neutra e satisfeita a conclusão da tarefa ('Terminei de comer'), enquanto **`全部食べてしまいました`** acrescenta uma carga emocional ('Acabei comendo tudo!'). Os dois são super úteis — e **`〜終わる`** combina perfeitamente com `〜たら` (`書き終わったら`) e `〜てから` (`食べ終わってから`)!",
            ],
          },
          {
            title: "Persistindo (〜続ける) e Terminando (〜終わる) no Dia a Dia",
            items: [
              {
                en: "Está chovendo sem parar desde de manhã.",
                literal: "Manhã-desde continuamente chuva cair-continuando-está.",
              },
              {
                en: "Quando você terminar de ler este romance, me conta suas impressões!",
                literal: "Este romance ler-terminar-quando, impressões me-conte-né!",
              },
              {
                en: "Vamos jogar videogame depois de terminar o dever de casa.",
                literal: "Dever-de-casa fazer-terminando-depois, jogo vamos-fazer.",
              },
            ],
          },
          {
            title: "O Ciclo de Vida de Quatro Etapas da Ação (Tudo na Raiz de ます!)",
            body: "• **Início gradual / planejado**: `Vます + 始める` (`勉強し始める`)\n• **Irrupção súbita**: `Vます + 出す` (`雨が降り出す`, `笑い出す`)\n• **Continuar fazendo**: `Vます + 続ける` (`降り続ける`, `歩き続ける`)\n• **Terminar completamente**: `Vます + 終わる` (`読み終わる`, `書き終わる`)",
          },
        ],
      },
      "sudden-storm-on-nakamichi": {
        heading: "Temporal Súbito e Terminando o Capítulo no Kohaku",
        blocks: [
          {
            paragraphs: [
              "Corra para escapar de um temporal repentino em Kichijōji com Leo e Mika até o aconchego do Kissaten Kohaku — vendo todos os quatro auxiliares de fase (`降り出す`, `降り続ける`, `読み始める`, `読み終わる`) narrarem uma tarde chuvosa acolhedora.",
              "Antes de correr para dentro, pegue duas dicas extras do dia a dia que deixam os verbos compostos de fase completamente naturais! Primeiro, repare como **cada auxiliar traz seu próprio grupo verbal** para o composto pronto: **`始める`** e **`続ける`** são verbos Ichidan (`始めます / 始めた`, `続けます / 続けた`), enquanto **`出す`** e **`終わる`** são verbos Godan (`出します / 出した`, `終わります / 終わった`). Isso significa que o grupo do verbo original não importa mais depois que você encaixa o auxiliar na raiz de `ます` — só o auxiliar final conjuga!",
              "Segundo, veja o que acontece com **verbos `する`** como `勉強する` ('estudar') ou `掃除する` ('limpar'): basta pegar a raiz de `ます` `し` e encaixar o auxiliar logo em seguida (`勉強し始める`, `勉強し続ける`, `掃除し終わる`). Você vai até ouvir falantes nativos usarem `〜始める`, `〜続ける` e `〜終わる` direto com substantivos (`勉強を始める`, `食事を続ける`), mas encaixá-los na raiz de `ます` do verbo permite descrever *qualquer* ação — de `泣き出す` ('desatar a chorar') a `食べ終わる` ('terminar de comer') — em uma única palavra elegante e inesquecível!",
              "Mais uma nuance divertida para **`〜出す`**: além de clima repentino (`降り出す`, `吹き出す` 'o vento começa a soprar') e emoções súbitas (`笑い出す`, `泣き出す`), falantes de japonês também usam quando alguém parte de repente em movimento — como `犬が急に走り出した！` ('O cachorro saiu correndo de repente!'). Sempre que uma cena passa da calma ao movimento súbito em um piscar de olhos, `Vます + 出す` é sua lente cinematográfica de zoom.",
              "Você pode até empilhar esses auxiliares de fase com outros padrões do N4 que já domina! Diga **`読み始めたばかりです`** ('Acabei de começar a ler!'), **`降り続けそうです`** ('Parece que vai continuar chovendo!') ou **`書き終わらないといけません`** ('Preciso terminar de escrever!'). Como todo verbo composto de fase se comporta como um verbo regular do seu auxiliar final (`始める/続ける` = Ichidan; `出す/終わる` = Godan), eles se encaixam direto em formas potenciais, `〜たら`, `〜てしまう` e `〜ている` sem nenhuma surpresa irregular — dando ritmo real às suas histórias, da faísca inicial ao ponto final.",
            ],
          },
          {
            title: "Empilhando Verbos de Fase Com Outros Padrões do N4",
            items: [
              {
                en: "Acabei de começar a ler este romance ontem.",
                literal: "Este romance quanto-a, ontem ler-comecei-recém é.",
              },
              {
                en: "Minha barriga doeu de repente e, no meio do caminho, não consegui mais continuar andando.",
                literal: "De-repente barriga doendo, no-meio andar-continuar-não-poder-tornou-se.",
              },
            ],
          },
          {
            title: "Fugindo de Um Pé-d'Água Repentino",
            location: "Nakamichi-dōri · Correndo para o Kissaten Kohaku",
            lines: [
              {
                speaker: "Leo",
                en: "Uau! Começou a chover de repente! E olha que até agora há pouco estava tão ensolarado!",
              },
              {
                speaker: "Mika",
                en: "Aii, vamos correr! Parece que vai continuar chovendo assim até o fim da tarde. Vamos nos abrigar da chuva no Kohaku!",
              },
              {
                speaker: "Kenji-san (enquanto eles entram correndo)",
                en: "Hahaha, vocês dois entraram com um baita embalo! Tomem, bebam um chá quentinho e recuperem o fôlego.",
              },
            ],
            punchline:
              "Mochi encarou os tênis encharcados deles e caiu na gargalhada na hora — bem, o mais perto de rir que uma gata tricolor cheia de dignidade consegue chegar.",
          },
          {
            title: "Terminando Um Capítulo Inteiro Com Chá Quente",
            location: "Kissaten Kohaku · Mesa Aconchegante Junto à Janela Chuvosa",
            lines: [
              {
                speaker: "Mika",
                en: "Ah, Leo, você já começou a ler aquele romance em japonês que comprou outro dia?",
              },
              {
                speaker: "Leo",
                en: "Sim! Comecei a ler há uma semana e acabei de terminar o Capítulo 1 agora mesmo!",
              },
              {
                speaker: "Mika",
                en: "Incrível! Mesmo quando aparecem palavras desconhecidas, continuar lendo sem desistir no meio do caminho é o que importa, né!",
              },
            ],
            punchline:
              "Quando a chuva finalmente parou, Leo já estava na metade do Capítulo 2 — e tinha cada verbo de fase gravado na cabeça.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "começar, iniciar a fazer ~ (gradual / planejado)",
        note: "V(raiz de ます) + 始める (Ichidan)",
      },
      {
        meaning: "começar de repente / irromper fazendo ~",
        note: "V(raiz de ます) + 出す (Godan す): 降り出す, 笑い出す, 泣き出す",
      },
      {
        meaning: "continuar fazendo ~, seguir fazendo ~",
        note: "V(raiz de ます) + 続ける (Ichidan)",
      },
      {
        meaning: "terminar de fazer ~ completamente",
        note: "V(raiz de ます) + 終わる (Godan る)",
      },
      {
        meaning: "abrigar-se da chuva",
        note: "喫茶店で雨宿りする",
      },
      {
        meaning: "impressões, pensamentos (após ler/assistir)",
        note: "感想を教えて = Me conta o que você achou!",
      },
      {
        meaning: "Capítulo 1",
        note: "章 (しょう) = capítulo",
      },
      {
        meaning: "no meio do caminho, pela metade",
        note: "途中で諦めないで = Não desista no meio do caminho",
      },
      {
        meaning: "florescer, desabrochar",
        note: "桜が咲き始めました = As cerejeiras começaram a florescer",
      },
      {
        meaning: "embalo, força, vigor",
        note: "すごい勢いで = com um grande embalo",
      },
    ],
    miniChecks: {
      "l59-check-dasu": {
        prompt:
          "Enquanto caminha na rua, pingos grossos de chuva começam a cair de repente do nada. Qual verbo captura melhor essa irrupção súbita?",
        choices: [
          "雨が降り終わりました。",
          "雨が降り出しました！",
          "雨が降る出しました！",
          "雨が降って出しました！",
        ],
        explanation:
          "Inícios súbitos e inesperados usam V(raiz de ます) + 出す → 降り出しました!",
      },
      "l59-check-hajimeru": {
        prompt:
          "Você começou intencionalmente a estudar japonês há seis meses. Qual frase é a mais natural?",
        choices: [
          "半年前に日本語を勉強し出しました。",
          "半年前に日本語を勉強し始めました。",
          "半年前に日本語を勉強して始めました。",
          "半年前に日本語を勉強する始めました。",
        ],
        explanation:
          "Inícios intencionais e planejados usam V(raiz de ます) + 始める → 勉強し始めました.",
      },
      "l59-check-tsuzukeru": {
        prompt: "Como se diz 'Continuei andando (歩く) por duas horas'?",
        choices: [
          "二時間歩くて続けました。",
          "二時間歩く続けました。",
          "二時間歩き続けました。",
          "二時間歩いた続けました。",
        ],
        explanation:
          "Encaixe 続ける diretamente na raiz de ます (歩き + 続ける → 歩き続けました).",
      },
      "l59-check-owaru": {
        prompt:
          "Como se diz 'Assim que eu terminar de escrever (書く) este e-mail, vou para casa'?",
        choices: [
          "このメールを書き終わったら、帰ります。",
          "このメールを書いて終わったら、帰ります。",
          "このメールを書く終わったら、帰ります。",
          "このメールを書いた終わったら、帰ります。",
        ],
        explanation:
          "Encaixe 終わる diretamente na raiz de ます (書き + 終わる → 書き終わったら).",
      },
    },
    takeaway:
      "Encaixe quatro auxiliares de fase compactos diretamente na raiz de ます de qualquer verbo para acompanhar uma ação com clareza da faísca inicial à linha de chegada: 〜始める para inícios planejados ou graduais (勉強し始める, 咲き始める), 〜出す para irrupções súbitas e inesperadas de clima, emoção ou movimento (降り出す, 笑い出す, 走り出す), 〜続ける para persistência contínua ou de longo prazo (降り続ける, 読み続ける) e 〜終わる para cruzar completamente a linha de chegada (読み終わる, 書き終わる) — lembrando que apenas o verbo auxiliar final conjuga nas formas polida, simples, potencial e condicional sempre que você narrar histórias, clima, irrupções súbitas ou metas diárias de estudo no Japão, fazendo cada narrativa fluir suavemente da primeira faísca até o ponto final.",
    practiceTools: [
      {
        action: "Treine raízes de ます para verbos compostos",
        reason:
          "Lembrar a raiz de ます na hora permite encaixar 始める, 出す, 続ける e 終わる sem esforço.",
      },
      {
        action: "Inspecione verbos compostos de fase em textos",
        reason: "Veja como os auxiliares de fase aparecem em histórias e previsões do tempo em japonês.",
      },
    ],
  },

  "timing-tokoro-bakari-madeni": {
    status: "draft",
    hook: {
      setting:
        "16h42 · Entrada do apartamento de Leo, cadarços meio amarrados, correndo para chegar antes das 17h nos correios quando o celular toca",
      text: "Mika liga bem na hora em que a mão de Leo toca a maçaneta: 'Ei, está livre?' Leo ri sem fôlego: 'Estou literalmente **prestes a sair de casa** (`出るところ`)! Preciso postar uma encomenda **até as 17h** (`五時までに`) — e **acabei de** embrulhá-la há trinta segundos (`包んだばかり`)!' Repare como os marcadores de tempo do japonês ficam cirúrgicos no JLPT N4: **`ところ`** dá zoom na fração exata de segundo de uma ação (prestes a / bem no meio / literalmente acabado de fazer), **`〜たばかり`** captura aquela sensação de *'ainda parece novinho/recente'*, e **`までに`** traça um prazo rígido ('até às 17h, no máximo') que você NUNCA deve confundir com o **`まで`** do N5 ('até as 17h, continuamente')!",
    },
    sections: {
      "precision-tokoro": {
        heading: "Precisão de Fração de Segundo: 〜ところだ, 〜ているところだ & 〜たところだ",
        blocks: [
          {
            paragraphs: [
              "Literalmente, **`ところ (所)`** significa 'lugar / ponto'. Coloque um verbo logo antes de **`ところです`** e ele aponta para o **ponto exato no tempo** em que a ação está neste segundo! Veja como mudar APENAS a forma verbal desloca a câmera por três quadros instantâneos:",
              "1. **`V(dicionário) + ところです`** = **Prestes a fazer V!**\n   • **`今、家を出るところです`** ('Estou literalmente prestes a sair de casa!')\n   • **`これから晩ご飯を食べるところです`** ('Estamos prestes a jantar!')\n2. **`Vている + ところです`** = **Bem no meio de fazer V!**\n   • **`今、レポートを書いているところです`** ('Estou bem no meio de escrever o relatório!')\n   • **`ちょうどコーヒーを淹れているところだよ`** ('Estou bem no meio de passar o café!')\n3. **`Vた + ところです`** = **Literalmente ACABOU de fazer V (segundos/minutos atrás)!**\n   • **`今、駅に着いたところです`** ('Acabei de chegar à estação agora mesmo!')\n   • **`さっき仕事が終わったところです`** ('O trabalho acabou literalmente há um instante!')",
              "Repare como **`今`** ('agora'), **`ちょうど`** ('bem na hora / exatamente'), **`これから`** ('a partir de agora') e **`さっき`** ('agora há pouco') se juntam naturalmente a **`〜ところです`** para deixar seu timing cristalino!",
            ],
          },
          {
            title: "Dando Zoom no Momento Exato Com 〜ところです",
            items: [
              {
                en: "Desculpe, estou literalmente prestes a almoçar agora mesmo.",
                literal: "Com-licença, agora exatamente almoço comer-ponto é.",
              },
              {
                en: "Estou bem no meio de enviar um e-mail para o Buchō.",
                literal: "Agora, gerente-para e-mail enviando-ponto é.",
              },
              {
                en: "Ah, o trem acabou de sair agora mesmo! Vamos esperar o próximo.",
                literal: "Ah, trem agora saiu-ponto é-sabe!",
              },
              {
                en: "Acabei de voltar para casa há um instante, então ainda estou de casaco.",
                literal: "Agora-há-pouco voltei-ponto-porque, ainda casaco vestindo.",
              },
            ],
          },
        ],
      },
      "feels-recent-ta-bakari": {
        heading: "Parece Novinho e Recente: 〜たばかり (vs. 〜たところ)",
        blocks: [
          {
            paragraphs: [
              "Espera — se **`〜たところ`** significa 'acabou de fazer', o que é **`V(forma た) + ばかり`** ('acabou de fazer ~')? Aqui está uma das distinções favoritas e mais limpas do JLPT N4:",
              "• **`〜たところ`** é **tempo OBJETIVO de cronômetro** — literalmente segundos ou poucos minutos atrás (`今着いたところ` — cheguei há 10 segundos!). Você NÃO pode dizer `先月日本へ来たところ` para algo do mês passado!\n• **`〜たばかり`** é **tempo SUBJETIVO emocional** — parece recente *no seu coração*, tenha acontecido há 2 minutos OU há 3 meses! **`先月日本へ来たばかりです`** ('*Acabei* de chegar ao Japão no mês passado!'), **`去年結婚したばかりです`** ('Eles *acabaram* de se casar no ano passado!'), **`買ったばかりのスマホを落とした！`** ('Deixei cair o smartphone que *acabei* de comprar!').",
              "Nota gramatical bônus: como `ばかり` se comporta como um substantivo / adjetivo な, ao colocar **`〜たばかり`** antes de um substantivo, conecte com **`の`**: **`届いたばかりの荷物`** ('uma encomenda que acabou de chegar'), **`焼きたてのパン` / `買ったばかりの靴`** ('sapatos que acabei de comprar').",
            ],
          },
          {
            title: "Não Use 〜たところ Para Eventos de Semanas ou Meses Atrás!",
            wrong: {
              literal: "たところ serve estritamente para momentos de segundos/minutos atrás, não para o mês passado.",
            },
            right: {
              en: "Acabei de entrar nesta empresa no mês passado.",
            },
            explanation:
              "Use 〜たところ para segundos/minutos literais atrás (今着いたところ); use 〜たばかり para qualquer coisa que ainda pareça recente (minutos, semanas ou até meses atrás).",
          },
        ],
      },
      "deadlines-madeni-vs-made": {
        heading: "Prazos Rígidos (までに 'Até / Antes de') vs. Duração Contínua (まで 'Até')",
        blocks: [
          {
            paragraphs: [
              "Por fim, domine um dos contrastes mais cobrados — e mais vitais na prática — do japonês: **`まで`** (Lição 18: **'até'**, ação contínua!) vs. **`までに`** (**'até / no máximo até'**, um prazo pontual!)!",
              "Sinta a diferença enorme na vida real:\n• **`五時まで働きます`** (`まで` = contínuo!) → 'Vou trabalhar *continuamente até* as 17h.'\n• **`五時までにレポートを出します`** (`までに` = prazo!) → 'Vou entregar o relatório *até* as 17h (em qualquer momento antes das 17h — 16h15, 16h40, 16h59!).'",
              "Imagine dizer ao seu chefe `五時までレポートを出します` sem `に` — soaria como se você fosse ficar ali entregando relatórios sem parar das 9h da manhã até as 17h! Lembre-se do teste de um segundo: **Estado/ação contínua? → `まで`** (`五時まで待つ` — esperar até as 17h). **Conclusão pontual antes de um limite? → `までに`** (`五時までに帰る` — voltar para casa até as 17h; `金曜日までに払う` — pagar até sexta-feira)!",
            ],
          },
          {
            title: "Prazo までに ('No Máximo Até') vs. Contínuo まで ('Até')",
            items: [
              {
                en: "Preciso postar esta encomenda nos correios até as 17h.",
                literal: "Esta encomenda 5-horas-até correios-para enviar-preciso.",
                note: "Ação pontual antes de um limite → までに!",
              },
              {
                en: "Vou ficar esperando no café até as 17h, tá!",
                literal: "5-horas-até café-em estou-esperando-né.",
                note: "Espera contínua até as 17h → まで (sem に!).",
              },
              {
                en: "Por favor, faça a inscrição até quarta-feira da semana que vem.",
                literal: "Semana-que-vem-de quarta-feira-até inscreva-se-por-favor.",
              },
            ],
          },
          {
            title: "Cola de Precisão Temporal",
            body: "• **Câmera instantânea (`ところ`)**: `V(dic.) + ところ` (prestes a) / `Vている + ところ` (no meio) / `Vた + ところ` (segundos atrás)\n• **Parece recente (`たばかり`)**: `Vた + ばかり` (minutos, semanas ou meses atrás; `VたばかりのN`)\n• **Contínuo vs. Prazo**: `まで` (contínuo até) vs. `までに` (prazo pontual até)",
          },
        ],
      },
      "post-office-sprint-scene": {
        heading: "Vencendo o Horário-Limite das 17h nos Correios",
        blocks: [
          {
            paragraphs: [
              "Corra pela rua principal de Kichijōji com Leo enquanto ele disputa contra o relógio das 17h dos correios — testando `出るところ`, `包んだばかり`, `着いたところ` e `五時までに` sob pressão real de Tóquio.",
              "Observe uma expressão extra super natural escondida na fala cotidiana com `ところ`: **`ちょうどいいところに来たね！`** ('Você chegou bem na hora certa!'). Repare também como **`〜たばかり`** permite descrever marcos novinhos da vida (`日本に来たばかり` — 'recém-chegado ao Japão', `引っ越したばかり` — 'recém-mudado', `結婚したばかり` — 'recém-casados') mesmo semanas ou meses depois, enquanto **`〜たところ`** mantém o cronômetro estritamente nos últimos segundos ou minutos (`今豆を挽き終わったところ` — 'acabei literalmente de moer os grãos neste segundo!'). E com **`まで`** (contínuo) vs. **`までに`** (prazo) dominados, você nunca mais vai perder um horário-limite de trem, devolução de biblioteca ou prazo no escritório!",
              "Um truque extra bem útil para **`ところ`**: você pode até tirar **`だ / です`** e anexar **`に`** (`ちょうど家を出るところに、電話がかかってきた` — 'Bem na hora em que eu estava prestes a sair de casa, tocou o telefone!'). Esse pequeno substantivo `ところ` transforma seu japonês em uma câmera de alta velocidade capturando a vida até o segundo exato, enquanto `〜たばかり` e `〜までに` cuidam de lembranças recentes e prazos rígidos sem esforço.",
            ],
          },
          {
            title: "A Ligação das 16h42",
            location: "Entrada do Apartamento de Leo · Correndo Contra o Relógio",
            lines: [
              {
                speaker: "Mika (ao telefone)",
                en: "Alô, Leo? O que você está fazendo agora?",
              },
              {
                speaker: "Leo",
                en: "Ah, estou literalmente prestes a sair de casa! Vou mandar uma encomenda para a minha irmã no Canadá, e preciso chegar nos correios até as 17h!",
              },
              {
                speaker: "Mika",
                en: "Uau, corre! Então eu vou esperar no Kohaku até as 17h30, aí você vem quando terminar de postar!",
              },
              {
                speaker: "Leo",
                en: "Obrigado! Acabei de fechar a caixa agora há pouco, então vou correr com tudo até lá!",
              },
            ],
            punchline:
              "Leo entrou deslizando pelas portas dos correios às 16h56, postou a caixa cheia de matcha com quatro minutos de sobra e entrou tranquilo no Kohaku às 17h12.",
          },
          {
            title: "Recuperando o Fôlego no Kissaten Kohaku",
            location: "Kissaten Kohaku · 17h12",
            lines: [
              {
                speaker: "Mika",
                en: "Bom trabalho! Chegou a tempo?",
              },
              {
                speaker: "Leo",
                en: "Sim, cheguei bem em cima da hora, quatro minutos antes! Ah, Kenji-san, o senhor está bem no meio de passar café?",
              },
              {
                speaker: "Kenji-san",
                en: "Isso mesmo, acabei literalmente de moer os grãos agora! Quer experimentar os novos grãos etíopes que acabaram de chegar no mês passado?",
              },
            ],
            punchline:
              "Objetivo 今挽き終わったところ vs. subjetivo 先月届いたばかり — servidos bem quentinhos em um café coado perfeito!",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "prestes a ~ / bem no meio de ~ / acabado literalmente de ~",
        note: "V(dic.) = prestes a; Vている = no meio; Vた = segundos atrás",
      },
      {
        meaning: "acabou de fazer ~ (parece recente, mesmo semanas/meses atrás)",
        note: "Antes de substantivo: 買ったばかりの靴",
      },
      {
        meaning: "agora há pouco, há um instante",
        note: "Combina naturalmente com 〜たところ e 〜たばかり",
      },
      {
        meaning: "até [prazo-limite]",
        note: "Ação pontual antes de um limite (contraste com まで = continuamente até)",
      },
      {
        meaning: "bem na hora, exatamente, justamente",
        note: "ちょうど今 = exatamente neste segundo",
      },
      {
        meaning: "inscrever-se, candidatar-se",
        note: "金曜日までに申し込む = inscrever-se até sexta-feira",
      },
      {
        meaning: "chegar, ser entregue (correspondência/encomendas)",
        note: "Intransitivo Godan く → 届いたばかり",
      },
      {
        meaning: "embrulhar (presente/encomenda)",
        note: "Godan む → 包んだばかり",
      },
      {
        meaning: "moer (grãos de café)",
        note: "豆を挽き終わったところ",
      },
      {
        meaning: "com toda a força / a toda velocidade",
        note: "全力で走る = correr com tudo",
      },
    ],
    miniChecks: {
      "l60-check-tokoro-about": {
        prompt:
          "Seu celular toca bem na hora em que você está prestes a embarcar no trem (電車に乗る). Como dizer 'Estou prestes a entrar no trem'?",
        choices: [
          "今、電車に乗るところです。",
          "今、電車に乗っているところです。",
          "今、電車に乗ったところです。",
          "今、電車に乗ったばかりです。",
        ],
        explanation:
          "'Prestes a fazer V' usa V(forma de dicionário) + ところです: 乗るところです.",
      },
      "l60-check-bakari-vs-tokoro": {
        prompt:
          "Você quer dizer 'Acabei de me mudar para Tóquio há três meses' (引っ越す). Qual terminação está correta?",
        choices: [
          "三か月前に東京へ引っ越したところです。",
          "三か月前に東京へ引っ越したばかりです。",
          "三か月前に東京へ引っ越すところです。",
          "三か月前に東京へ引っ越しているところです。",
        ],
        explanation:
          "Como três meses atrás parece subjetivamente recente (não literalmente segundos atrás), use 〜たばかりです.",
      },
      "l60-check-madeni": {
        prompt:
          "Escolha a partícula certa: このレポートは金曜日の五時 ___ 出してください ('Por favor, entregue este relatório até as 17h de sexta-feira').",
        choices: ["まで", "までに", "ごろ", "ながら"],
        explanation:
          "Uma entrega pontual antes de um prazo-limite exige までに ('no máximo até'), não まで ('continuamente até').",
      },
      "l60-check-made-continuous": {
        prompt:
          "Escolha a partícula certa: 図書館で六時 ___ 勉強します ('Vou estudar na biblioteca até as 18h').",
        choices: ["までに", "まで", "ばかり", "ところ"],
        explanation: "Estudar continuamente até as 18h usa まで (sem に).",
      },
    },
    takeaway:
      "Marque cada momento em japonês com precisão de cronômetro: use V(dic.) / Vている / Vた + ところです para a fração exata de segundo (prestes a / bem no meio / segundos atrás), use Vた + ばかり para qualquer coisa que ainda pareça subjetivamente novinha ou recente (seja há dois minutos ou três meses), e mantenha まで contínuo estritamente separado de prazos rígidos com までに para nunca mais perder outro trem, horário dos correios, devolução de biblioteca, entrega importante no escritório ou encontro de fim de semana.",
    practiceTools: [
      {
        action: "Compare ところ, たばかり e までに",
        reason: "Veja como marcadores exatos de tempo aparecem em conversas reais e e-mails de trabalho.",
      },
      {
        action: "Treine vocabulário de tempo e tarefas do N4",
        reason: "Revise palavras como さっき, ちょうど, 届く e 申し込む.",
      },
    ],
  },

  "while-during-aida-okini": {
    status: "draft",
    hook: {
      setting:
        "14h15 · Um trem local ensolarado de fim de semana deslizando rumo a Kamakura, onde os expressos passam a cada dez minutos e Leo acabou de cochilar",
      text: "Em um passeio preguiçoso de domingo para Kamakura, Mika lê seu romance tranquilamente *durante todo o tempo* em que Leo está dormindo (**`レオが寝ている間`**) — e em algum ponto depois de Yokohama, o celular de Leo vibra com uma mensagem *enquanto* ele cochila (**`寝ている間に`**)! Repare nessa única partícula minúscula **`に`**! Assim como `まで` vs. `までに` na Lição 60, colocar ou tirar **`に`** depois de **`間 (あいだ)`** muda toda a linha do tempo de *sobreposição contínua* para *um evento pontual dentro de uma janela*. Junte isso com **`〜おきに`** ('a cada X minutos / dias') para os trens e ônibus famosos pela pontualidade de Tóquio, e sua precisão temporal sobe direto ao nível nativo.",
    },
    sections: {
      "continuous-aida": {
        heading: "Durante Todo o Período: 〜間 (あいだ)",
        blocks: [
          {
            paragraphs: [
              "Pense em **`間 (あいだ)`** sem `に` como **duas trilhas de filme paralelas rodando lado a lado do começo ao fim!** A Ação B continua *durante toda a duração* do Estado A:",
              "• **`レオが寝ている間、私はずっと本を読んでいました`** ('Durante todo o tempo em que Leo estava dormindo, fiquei lendo um livro.')\n• **`夏休みの間、毎日日本語を勉強しました`** ('Durante todas as férias de verão, estudei japonês todos os dias.')\n• **`日本にいる間、いろいろな地方を旅行したいです`** ('Durante todo o tempo em que estiver no Japão, quero viajar por várias regiões.')",
              "Repare como cada classe de palavra se conecta limpinha antes de **`間`** (exatamente as mesmas regras de modificador nominal de `とき` e `場合`!):\n• **Verbo**: **`Vている` + `間`** (ou verbos de estado como `いる` / `ある` na forma de dicionário: `日本にいる間`, `時間がある間`)!\n• **Adjetivo い**: mantém `い` (`若い間` — enquanto jovem; `暖かい間` — enquanto estiver quente).\n• **Adjetivo な**: leva **`な`** (`元気な間` — enquanto saudável; `暇な間` — enquanto estiver livre).\n• **Substantivo**: leva **`の`** (`夏休みの間` — durante as férias de verão; `会議の間` — durante a reunião).",
              "Espera — qual é a diferença entre **`〜間`** e o **`〜ながら`** ('enquanto') da Lição 32? Lembre-se da nossa regra de ouro: **`ながら`** exige a **MESMA pessoa** fazendo duas ações ao mesmo tempo (`音楽を聞きながら勉強する`). Já **`間`** lida tranquilamente com **DUAS PESSOAS diferentes** (`赤ちゃんが寝ている間、母は掃除をしていた` — 'Enquanto o bebê dormia, a mãe estava limpando') E com períodos de tempo como férias e reuniões!",
            ],
          },
          {
            title: "Duas Trilhas Paralelas Contínuas Com 〜間 (Sem に!)",
            items: [
              {
                en: "Durante todo o tempo em que a criança estava dormindo, fiquei em silêncio.",
                literal: "Criança dormindo-período, continuamente silencioso-mantive.",
                note: "Ambas as ações correm continuamente do início ao fim → 間 (sem に).",
              },
              {
                en: "Durante a aula (o tempo todo), não se pode olhar o smartphone.",
                literal: "Aula-de período, smartphone olhar-não-pode.",
              },
              {
                en: "Durante todas as férias de verão, trabalhei meio período em uma cafeteria o tempo todo.",
                literal: "Férias-de-verão-de período, continuamente cafeteria-em meio-período-trabalhei.",
              },
            ],
          },
        ],
      },
      "punctuated-aida-ni": {
        heading: "Um Evento Pontual Dentro de Uma Janela: 〜間に (あいだに)",
        blocks: [
          {
            paragraphs: [
              "Agora encaixe a partícula pontual **`に`** no final: **`〜間に (あいだに)`**! Em vez de duas trilhas paralelas rodando o tempo todo, **`間に`** marca um **evento rápido e pontual que acontece em ALGUM MOMENTO DENTRO da janela** (antes que a janela se feche!):",
              "• **`私が寝ている間に、雪が降りました`** ('Enquanto eu estava dormindo, nevou!') — você não ficou necessariamente olhando nevar por oito horas seguidas; em algum momento durante o seu sono, aconteceu!\n• **`ちょっとトイレに行っている間に、電車が出ちゃった！`** ('Enquanto fui rapidinho ao banheiro, o trem partiu!')\n• **`忘れない間に、メモしておきましょう`** ('Enquanto ainda não esquecemos [antes de esquecer!], vamos anotar!')\n• **`日本にいる間に、一度は北海道へ行きたいです`** ('Enquanto estiver no Japão, quero ir a Hokkaido pelo menos uma vez!')",
              "Olhe para essa última frase e sinta a diferença exata entre **`日本にいる間`** e **`日本にいる間に`**: **`日本にいる間、毎日日記を書きます`** = continuamente todos os dias da sua estadia (`間`); **`日本にいる間に、富士山に登りたい`** = realizar essa escalada pontual em algum momento *antes* de deixar o Japão (`間に`)!",
            ],
          },
          {
            title: "Use 間に (Não 間 Sozinho!) Para Um Evento Pontual Dentro de Um Período!",
            wrong: {
              literal: "Soa como se o telefone tivesse tocado sem parar durante os 20 minutos inteiros em que você tomou café!",
            },
            right: {
              en: "Enquanto eu estava tomando café, o telefone tocou.",
            },
            explanation:
              "Eventos pontuais que acontecem dentro de uma janela de tempo (telefone tocar, encomenda chegar, trem partir) exigem o に pontual: 〜間に.",
          },
          {
            title: "Eventos Pontuais Dentro de Uma Janela Com 〜間に",
            items: [
              {
                en: "Parece que chegou uma entrega enquanto eu estava no banho.",
                literal: "Banho-em estando-durante-em, entrega veio-parece.",
              },
              {
                en: "Vamos tomar a sopa enquanto ainda está quentinha!",
                literal: "Sopa quente-período-em vamos-comer!",
              },
              {
                en: "Enquanto você estava fora, houve uma ligação da Mika.",
                literal: "Ausência-de período-em, Mika-san-de ligação existiu.",
              },
            ],
          },
        ],
      },
      "intervals-oki-ni": {
        heading: "Repetindo em Intervalos Regulares: [Número + Contador] + おきに",
        blocks: [
          {
            paragraphs: [
              "Esperando na plataforma de um trem em Tóquio ou tomando remédio para resfriado, você precisa o tempo todo dizer **'a cada 10 minutos', 'a cada 2 horas', 'dia sim, dia não' ou 'a cada 3 metros'.** Conheça **`おきに`** (do verbo `置く` 'colocar um espaço/intervalo')!",
              "Anexe **`おきに`** diretamente depois de qualquer intervalo de tempo ou distância:\n• **`この電車は十分おきに来ます`** ('Este trem passa a cada dez minutos.')\n• **`薬は六時間おきに飲んでください`** ('Por favor, tome o remédio a cada seis horas.')\n• **`オリンピックは四年おきに開かれます`** ('As Olimpíadas são realizadas a cada quatro anos.')",
              "Agora pegue UMA peculiaridade famosa do N4 para **`一日おきに`** ('dia sim, dia não'!) vs. **`毎日`** ('todos os dias'): literalmente, `おき` conta o **espaço deixado entre** os eventos! Com minutos, horas e anos (`十分おきに`, `二時間おきに`, `四年おきに`), o japonês moderno simplesmente significa 'a cada 10 minutos / a cada 2 horas / a cada 4 anos'. Já com **`一日おきに`** ('deixando um dia no meio'), significa **dia sim, dia não** (segunda → pula terça → quarta)! Saber essa única nuance faz você parecer um craque de japonês tanto nas provas quanto na rotina.",
            ],
          },
          {
            title: "間 vs. 間に vs. おきに — Guia Visual Rápido",
            body: "• **`〜間` (sem `に`)**: Dois estados contínuos rodando lado a lado (`寝ている間、ずっと本を読んでいた`)\n• **`〜間に` (com `に`)**: Evento pontual acontecendo dentro de um período (`寝ている間に、電話が鳴った`)\n• **`〜おきに`**: Intervalo regular repetitivo (`十分おきに電車が来る`; `一日おきに` = dia sim, dia não!)",
          },
        ],
      },
      "kamakura-train-ride-scene": {
        heading: "Viagem de Trem de Domingo para Kamakura",
        blocks: [
          {
            paragraphs: [
              "Embarque no trem ensolarado de fim de semana para Kamakura com Leo e Mika — vendo `間`, `間に` e `おきに` transformarem um bate-volta relaxante à beira-mar em japonês de N4 sem esforço. Repare como Mika usa `間` naturalmente para sua leitura contínua, `間に` para a mensagem repentina que chegou no celular de Leo e `おきに` para o charmoso bonde costeiro Enoden!",
              "Antes de pisar na plataforma, guarde um detalhe extra para **`おきに`**: além de tempo (`十分おきに`, `二時間おきに`, `一日おきに`), **`おきに`** também funciona para **espaçamento físico e distância!** Em um mapa de trilha ou caminho de parque, **`百メートルおきにベンチがあります`** significa 'Há um banco a cada 100 metros', e **`一行おきに書いてください`** em uma folha de exercícios significa 'Por favor, escreva pulando uma linha (linha sim, linha não)!' Seja medindo horários de trem, doses de remédio ou bancos à beira-mar, `〜おきに` mantém tudo igualmente espaçado e cristalino.",
            ],
          },
          {
            title: "Cochilando Depois de Yokohama",
            location: "Linha JR Yokosuka · Indo para Kamakura",
            lines: [
              {
                speaker: "Leo (acordando)",
                en: "Hmm… ué, já passamos de Yokohama?! Desculpa, Mika, quanto tempo eu dormi?",
              },
              {
                speaker: "Mika",
                en: "Uns trinta minutos! Durante todo o tempo em que você estava dormindo eu fiquei lendo meu romance, então está tudo ótimo. Ah, enquanto você dormia chegou uma mensagem do Kenji-san!",
              },
              {
                speaker: "Leo",
                en: "Verdade! Diz: 'Enquanto estiverem em Kamakura, deem uma passada também na cafeteria antiga à beira-mar.' Que gentil!",
              },
              {
                speaker: "Mika",
                en: "Adorei! Quando chegarmos a Kamakura vamos pegar o bonde Enoden. Se bem me lembro, ele sai a cada doze minutos!",
              },
            ],
            punchline:
              "Doze minutos depois, o bonde verde retrô Enoden chacoalhava bem ao longo da costa cintilante do Pacífico — pontualíssimo.",
          },
          {
            title: "Café à Beira-Mar Antes do Pôr do Sol",
            location: "Antiga Cafeteria à Beira-Mar · De Frente para a Baía de Sagami",
            lines: [
              {
                speaker: "Leo",
                en: "Uau, o mar está cintilando! Vamos tirar fotos enquanto ainda está claro!",
              },
              {
                speaker: "Mika",
                en: "Sim! Ah, ouvi dizer que o dono daqui caminha pela praia dia sim, dia não. Que inveja boa!",
              },
              {
                speaker: "Leo",
                en: "Demais! Enquanto eu estiver no Japão, quero descobrir muito mais lugares maravilhosos assim.",
              },
            ],
            punchline:
              "Entre ondas cintilantes, trens retrô a cada doze minutos e um contraste impecável de 間 vs. 間に, Kamakura entrou na hora no top três de Leo.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "durante todo o tempo em que ~, enquanto ~",
        note: "Ambas as orações continuam em paralelo do início ao fim",
      },
      {
        meaning: "em algum momento enquanto / durante ~",
        note: "Marca um evento pontual ocorrendo dentro de uma janela de tempo",
      },
      {
        meaning: "a intervalos de ~, a cada ~",
        note: "十分おきに = a cada 10 min; 一日おきに = dia sim, dia não",
      },
      {
        meaning: "serviço de entrega de encomendas em domicílio",
        note: "A famosa entrega pontual de pacotes do Japão",
      },
      {
        meaning: "estar fora de casa, ausência",
        note: "留守の間に = enquanto você estava fora de casa",
      },
      {
        meaning: "passar (por uma estação/horário)",
        note: "横浜を過ぎた = passamos de Yokohama",
      },
      {
        meaning: "ao longo da costa / à beira-mar",
        note: "海沿いの道 = estrada costeira",
      },
      {
        meaning: "cintilante, brilhante",
        note: "海がキラキラしている = o mar está cintilando",
      },
      {
        meaning: "com inveja (boa/amigável)",
        note: "うらやましいなあ！ = Que inveja!",
      },
      {
        meaning: "anotar um lembrete",
        note: "忘れない間にメモしよう = Vamos anotar antes de esquecer",
      },
    ],
    miniChecks: {
      "l61-check-aida-continuous": {
        prompt:
          "Qual frase diz corretamente 'Durante todo o tempo em que o bebê dormia, fiquei assistindo TV sem parar'?",
        choices: [
          "赤ちゃんが寝ている間、ずっとテレビを見ていました。",
          "赤ちゃんが寝ている間に、ずっとテレビを見ていました。",
          "赤ちゃんが寝ているおきに、ずっとテレビを見ていました。",
          "赤ちゃんが寝た間、ずっとテレビを見ていました。",
        ],
        explanation:
          "Quando a Ação B continua durante TODA a duração do Estado A (ずっと), use 間 sozinho (sem に).",
      },
      "l61-check-aidani-punctuated": {
        prompt:
          "Como se diz 'Enquanto eu estava fora de casa (留守), um amigo passou lá'?",
        choices: [
          "留守の間、友達が来ました。",
          "留守の間に、友達が来ました。",
          "留守のおきに、友達が来ました。",
          "留守だ間に、友達が来ました。",
        ],
        explanation:
          "Um evento pontual (a visita de um amigo) dentro de um período exige 間に, ligado ao substantivo 留守 com の: 留守の間に.",
      },
      "l61-check-okini": {
        prompt: "Como se diz 'Este ônibus passa a cada quinze minutos'?",
        choices: [
          "このバスは十五分間来ます。",
          "このバスは十五分間に来ます。",
          "このバスは十五分おきに来ます。",
          "このバスは十五分までに来ます。",
        ],
        explanation:
          "Intervalos regulares repetitivos usam [Duração] + おきに: 十五分おきに来ます.",
      },
      "l61-check-ichinichi-okini": {
        prompt: "O que significa 一日おきにジムへ行きます?",
        choices: [
          "Vou à academia todos os dias.",
          "Vou à academia dia sim, dia não (deixando um dia no meio).",
          "Vou à academia uma vez por mês.",
          "Fico na academia o dia inteiro.",
        ],
        explanation:
          "一日おきに literalmente coloca um dia de intervalo entre cada visita — significando 'dia sim, dia não!'",
      },
    },
    takeaway:
      "Distinga sobreposição contínua de momentos pontuais com uma única partícula minúscula: use 〜間 (sem に) quando dois estados ou ações correm lado a lado do começo ao fim (寝ている間、ずっと本を読んでいた), use 〜間に (com に) quando um evento rápido e pontual acontece dentro de uma janela de tempo (寝ている間に電話が鳴った), e use [Intervalo] + おきに para intervalos regulares repetitivos de tempo ou espaço — lembrando que 一日おきに significa 'dia sim, dia não!' — mantendo cada tabela de horários de trem, rotina de remédios e relato de viagem cristalinos do início ao fim sempre que você viajar ou se deslocar pelo Japão.",
    practiceTools: [
      {
        action: "Compare 間, 間に e おきに em frases reais",
        reason: "Inspecione como orações temporais enquadram eventos contínuos vs. pontuais.",
      },
      {
        action: "Revise vocabulário de viagem e horários do N4",
        reason: "Treine palavras como 宅配便, 留守, 過ぎる e 間に合う.",
      },
    ],
  },
};

export const WRAP_UPS_59_61 = {
  "starting-continuing-finishing":
    "Anexe 始める, 出す, 続ける ou 終わる à raiz de ます de um verbo para expressar começar, um início súbito, continuar ou terminar. Por exemplo, 読み続ける significa 'continuar lendo' e 読み終わる significa 'terminar de ler'.",
  "timing-tokoro-bakari-madeni":
    "Forma de dicionário + ところ é 'estar prestes a', 〜ているところ é 'estar no meio de' e 〜たところ é 'acabar de'. 〜たばかり também expressa algo recente, julgado pela perspectiva de quem fala. までに define um prazo-limite, enquanto まで marca um ponto final ou continuação até aquele horário.",
  "while-during-aida-okini":
    "〜間 pode descrever algo continuando durante todo um período, enquanto 〜間に pode situar um evento dentro desse período. [Número + contador] + おきに descreve um intervalo recorrente; 一日おきに significa 'dia sim, dia não'.",
};

export const MEDIA_59_61 = {
  "starting-continuing-finishing.hero": {
    alt: "Leo se apressando sob o toldo do Kissaten Kohaku quando a chuva começa de repente, com sua apostila debaixo do braço",
    caption:
      "Um pé-d'água repentino interrompe a caminhada de Leo; assim que chega ao Kohaku, ele começa a estudar e continua até terminar o capítulo.",
  },
  "starting-continuing-finishing.section.hajimeru-vs-dasu": {
    alt: "Dois amigos caminham sob cerejeiras enquanto a chuva começa ao longe",
    caption: "As flores começam a se abrir gradualmente, enquanto a chuva pode começar de repente.",
  },
  "starting-continuing-finishing.section.tsuzukeru-continuing": {
    alt: "Dois amigos caminham sob guarda-chuvas em meio à chuva constante",
    caption: "A chuva continua caindo enquanto os amigos seguem caminhando.",
  },
  "starting-continuing-finishing.section.owaru-finishing-completely": {
    alt: "Um jovem relaxa ao lado de um livro fechado e uma xícara de café em uma cafeteria chuvosa",
    caption: "Um livro fechado marca o fim de uma sessão de leitura.",
  },
  "starting-continuing-finishing.section.sudden-storm-on-nakamichi": {
    alt: "Dois amigos leem juntos em uma cafeteria enquanto chove lá fora",
    caption: "Dentro do Kohaku, Leo e Mika leem enquanto a chuva continua.",
  },

  "timing-tokoro-bakari-madeni.hero": {
    alt: "Leo alcançando o celular vibrando na entrada do apartamento, com um cadarço meio amarrado e uma encomenda embrulhada pronta junto à porta",
    caption:
      "Às 16h42, Leo está prestes a sair e acabou de embrulhar um pacote, com o horário-limite dos correios a menos de vinte minutos.",
  },
  "timing-tokoro-bakari-madeni.section.precision-tokoro": {
    alt: "Um jovem se prepara para abrir uma encomenda",
    caption: "Precisão de Fração de Segundo: 〜ところだ, 〜ているところだ & 〜たところだ",
  },
  "timing-tokoro-bakari-madeni.section.feels-recent-ta-bakari": {
    alt: "Sapatos novos ao lado de uma caixa de entrega aberta",
    caption: "Parece Novinho e Recente: 〜たばかり (vs. 〜たところ)",
  },
  "timing-tokoro-bakari-madeni.section.deadlines-madeni-vs-made": {
    alt: "Um relógio e uma encomenda ao lado de uma agência dos correios",
    caption: "Prazos Rígidos (までに 'Até / Antes de') vs. Duração Contínua (まで 'Até')",
  },
  "timing-tokoro-bakari-madeni.section.post-office-sprint-scene": {
    alt: "Um homem chega a uma agência dos correios com uma encomenda",
    caption: "Vencendo o Horário-Limite das 17h nos Correios",
  },

  "while-during-aida-okini.hero": {
    alt: "Leo cochila ao lado da janela do trem enquanto Mika lê, e seu celular vibra enquanto o trem rumo a Kamakura passa pela costa",
    caption:
      "Mika lê o tempo todo em que Leo dorme (間), uma mensagem chega durante esse intervalo (間に) e o trem circula em intervalos regulares (おきに).",
  },
  "while-during-aida-okini.section.continuous-aida": {
    alt: "A paisagem rural passa do lado de fora da janela de um trem",
    caption: "Durante Todo o Período: 〜間 (あいだ)",
  },
  "while-during-aida-okini.section.punctuated-aida-ni": {
    alt: "Passageiros avistam o mar pela janela de um trem",
    caption: "Um Evento Pontual Dentro de Uma Janela: 〜間に (あいだに)",
  },
  "while-during-aida-okini.section.intervals-oki-ni": {
    alt: "Luminárias igualmente espaçadas alinham uma plataforma ferroviária",
    caption: "Repetindo em Intervalos Regulares: [Número + Contador] + おきに",
  },
  "while-during-aida-okini.section.kamakura-train-ride-scene": {
    alt: "Dois amigos admiram o mar durante uma viagem de trem",
    caption: "Viagem de Trem de Domingo para Kamakura",
  },
};

export const META_59_61 = {
  "starting-continuing-finishing": {
    title: "Começar, Continuar e Terminar Ações (始める・続ける・終わる・出す)",
    subtitle:
      "Encaixando verbos de fase na raiz dos verbos para mostrar quando ações começam, irrompem, persistem ou terminam",
    summary:
      "Pego por um temporal repentino em Kichijōji (雨が降り出す), Leo descobre como quatro verbos auxiliares se encaixam em qualquer raiz de ます para acompanhar o ciclo de vida exato de uma ação.",
    focusPoints: [
      "Começar: 〜始める (início gradual) vs. 〜出す (irrupção súbita)",
      "Continuar: 〜続ける",
      "Terminar completamente: 〜終わる",
    ],
  },
  "timing-tokoro-bakari-madeni": {
    title: "Agora Mesmo, Recém-Terminado e Prazos (ところ・たばかり・までに)",
    subtitle:
      "Marcando momentos exatos com ところ, conclusões recentes com たばかり / さっき e prazos com までに",
    summary:
      "Tentar vencer o horário-limite das 17h nos correios (五時までに) enquanto Mika liga bem na hora em que ele está saindo pela porta (出るところ) torna inesquecíveis os marcadores de tempo de precisão do N4.",
    focusPoints: [
      "Momento exato: 〜ところ (prestes a), 〜ているところ (no meio), 〜たところ (acabou de)",
      "Parece recente: 〜たばかり e 'agora há pouco' さっき",
      "Prazos: 〜までに ('até / antes de' um horário, vs. まで 'até' contínuo)",
    ],
  },
  "while-during-aida-okini": {
    title: "Enquanto, Durante e Repetindo em Intervalos (間・間に・おきに)",
    subtitle:
      "Distinguindo 間 contínuo de 間に pontual, além de intervalos recorrentes com おきに",
    summary:
      "Pegar um trem que passa a cada dez minutos (十分おきに) e cochilar enquanto Mika lê (寝ている間に) esclarece por que uma única partícula に transforma 間.",
    focusPoints: [
      "Durante todo o período: 〜間 (あいだ)",
      "Acontecendo em um ponto durante um período: 〜間に (あいだに)",
      "Intervalos regulares: 〜おきに (a cada X minutos / dias)",
    ],
  },
};
