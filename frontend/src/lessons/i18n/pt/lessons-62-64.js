// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 62–64:
 * - purpose-and-necessity
 * - commands-nasai-and-na
 * - possibility-certainty-hazu
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_62_64 = {
  "purpose-and-necessity": {
    status: "draft",
    hook: {
      setting:
        "13h45 · O balcão iluminado de recepção da Biblioteca Central de Musashino, onde Leo está fazendo seu primeiro cartão de biblioteca japonês",
      text: "Espera um segundo — a gente não acabou de aprender na Lição 52 que **`〜のに`** significa um 'embora / apesar de' frustrado?! Surpresa!! Quando **`〜のに`** vem depois de um **verbo na forma simples de dicionário** e leva a palavras de **utilidade, custo ou tempo** (`便利だ`, `役に立つ`, `使う`, `時間がかかる`, `必要だ`), ele se transforma em um superpoder de N4 completamente calmo e prático que significa **'para fazer ~ / a fim de ~'**! Fazer um cartão de biblioteca (`本を借りるのにカードが必要です`) e planejar o orçamento de uma viagem a Quioto (`京都へ行くのに三万円かかります`) nos permite destravar **`V(dic) + のに`**, **`が必要 / 必要がある`** e o formal **`なければならない`** em uma única tarde bem organizada.",
    },
    sections: {
      "purpose-usefulness-noni": {
        heading: "A Segunda Face de のに: Propósito e Utilidade (V辞書形 + のに)",
        blocks: [
          {
            paragraphs: [
              "Pegue a **forma simples de dicionário** de qualquer verbo (`切る`, `借りる`, `覚える`, `行く`) e adicione **`のに`** (literalmente o nominalizador `の` + a partícula de alvo `に` = 'para o ato de fazer V!'). Depois, complete com um predicado sobre **utilidade, adequação, custo, tempo ou necessidade**:",
              "• **Utilidade (`便利だ / いい / 役に立つ / 使う`)**:\n  `このアプリは漢字を覚えるのにとても便利です` ('Este aplicativo é super prático *para* memorizar kanji!')\n  `このはさみは花を切るのに使います` ('Usamos esta tesoura *para* cortar flores.')\n• **Tempo e Custo (`時間がかかる / お金がかかる`)**:\n  `家から会社へ行くのに四十分かかります` ('Leva 40 minutos *para* ir de casa ao escritório.')\n  `引っ越しをするのに十万円かかりました` ('Custou 100.000 ienes *para* fazer a mudança.')\n• **Necessidade (`必要だ`)**:\n  `図書館で本を借りるのに、住所がわかるものが必要です` ('*Para* pegar livros emprestados na biblioteca, você precisa de algo que mostre seu endereço.')",
              "Como NUNCA confundir **`のに` de propósito** com **`のに` frustrado de 'embora'**? Olhe para a segunda metade da frase! Se a segunda metade avalia **utilidade, tempo, dinheiro ou necessidade** (`便利`, `使う`, `かかる`, `必要`), é 100% **`のに` de propósito** ('para / a fim de')! Se a segunda metade expressa um **choque inesperado** (`並んだのに売り切れた!`), é o 'embora' frustrado!",
            ],
          },
          {
            title: "Indicando Propósito, Custo e Utilidade Com V(dicionário) + のに",
            items: [
              {
                en: "Este dicionário é super útil para estudar japonês.",
                literal: "Este dicionário japonês estudar-para muito útil é.",
              },
              {
                en: "Para ir de Tóquio a Quioto, leva um pouco mais de duas horas de Shinkansen.",
                literal: "Tóquio-de Quioto-para ir-para, Shinkansen-de 2-horas-um-pouco leva.",
              },
              {
                en: "Esta sala espaçosa é perfeita para dar uma festa.",
                literal: "Esta espaçosa sala festa realizar-para bem-boa é.",
              },
            ],
          },
        ],
      },
      "necessity-hitsuyou": {
        heading: "Dizendo o Que Você Precisa: [Substantivo] が必要 & V(dicionário) + 必要がある",
        blocks: [
          {
            paragraphs: [
              "Agora conheça a palavra limpa e versátil para **'necessário / necessidade'**: **`必要 (ひつよう)`**! Ela funciona sem esforço tanto para **coisas de que você precisa** quanto para **ações que você precisa fazer**:",
              "1. **Precisar de algo (`[Substantivo] が必要です` — adjetivo な)**:\n   • `申し込みにパスポートが必要です` ('É necessário um passaporte para a inscrição.')\n   • `明日の準備にまだ時間が必要です` ('Ainda preciso de tempo para os preparativos de amanhã.')\n   • `予約は必要ありません` ('Não é necessário fazer reserva!')\n2. **Precisar FAZER uma ação (`V(dicionário) + 必要があります`)**:\n   • `出発の前に切符を買う必要があります` ('É necessário comprar as passagens antes da partida.')\n   • `もう少し詳しく調べる必要があります` ('Precisamos investigar isso um pouco mais a fundo.')\n   • Negativa: **`急ぐ必要はありません`** ('Não há necessidade de ter pressa!' — uma frase de escritório super educada e tranquilizadora!).",
              "Repare como **`V(dic) + 必要があります`** soa mais calmo, objetivo e profissional do que um 'tenho que...' pessoal (`なくちゃ`). Em reuniões de trabalho, apresentações e textos formais, **`〜必要があります`** e **`〜必要はありません`** soam notavelmente polidos!",
            ],
          },
          {
            title: "Use a Forma de Dicionário Antes de 必要がある (Nunca Forma ます nem Forma て!)",
            wrong: {
              literal: "A forma polida ます e a forma て não podem modificar o substantivo 必要.",
            },
            right: {
              en: "Preciso praticar mais. Não há necessidade de acordar cedo.",
            },
            explanation:
              "必要 é um substantivo ('necessidade'), portanto verbos diretamente antes dele sempre usam a forma simples de dicionário (練習する必要がある, 起きる必要はない).",
          },
        ],
      },
      "formal-obligation-nakereba": {
        heading: "Obrigação Formal e Padrão: 〜なければいけない / 〜なければならない",
        blocks: [
          {
            paragraphs: [
              "Lá na Lição 37, você aprendeu `〜ないといけません` e `〜なくてはいけません` (informal `〜なくちゃ`). Agora complete seu conjunto de obrigações do N4 com os **dois irmãos mais nítidos do registro formal/escrito**, formados transformando `ない` em sua **condicional `ば`** (`ない` → **`なければ`**!):",
              "• **`Vなければ + いけません`** (padrão polido e cotidiano): `明日までに本を返さなければいけません` ('Tenho que devolver o livro até amanhã.')\n• **`Vなければ + なりません`** (formal, redações, notícias, normas oficiais): `図書館のカードを作るには、身分証明書を見せなければなりません` ('Para fazer um cartão da biblioteca, é preciso apresentar um documento com foto.').\n• **Atalho falado informal**: assim como `なくては` encolheu para `なくちゃ`, **`なければ`** encolhe com clareza para **`なきゃ`** (`もう帰らなきゃ！` — 'Tenho que ir para casa!').",
              "Agora você reconhece **100% das terminações de 'ter que / dever' em japonês** — seja em um formulário oficial do governo (`なければならない`), em um e-mail educado de trabalho (`なければいけません`) ou nas mensagens rápidas de Mika (`帰らなきゃ！`)!",
            ],
          },
          {
            title: "Propósito, Necessidade e Obrigação Formal — Todos os Três Juntos",
            body: "• **Propósito / Utilidade**: `V(dic) + のに` + `便利だ / 使う / かかる / 必要だ`\n• **Necessidade**: `[Subst.] が必要です` / `V(dic) + 必要があります` (sem necessidade: `〜必要はありません`)\n• **'Deve / ter que' formal**: `Vなければ + いけません / なりません` (informal falado: **`〜なきゃ`**)",
          },
        ],
      },
      "library-card-application-scene": {
        heading: "Fazendo o Primeiro Cartão de Biblioteca Japonês de Leo",
        blocks: [
          {
            paragraphs: [
              "Aproxime-se do balcão de recepção da Biblioteca Central de Musashino com Leo enquanto ele faz seu cartão novinho em folha — ouvindo o `のに` de propósito, `が必要`, `必要がある` e `なければならない` brilharem em uma tarefa real do bairro.",
              "Antes de chegar ao balcão da biblioteca, faça uma pausa e admire como o **`のに` de propósito** combina sem esforço com **orçamentos, deslocamentos e explicações sobre ferramentas** no dia a dia do Japão. Sempre que quiser contar a um amigo quanto tempo leva um trajeto (`駅まで歩くのに十五分かかります`), quanto custa um hobby (`カメラを買うのにお金がかかります`) ou para que serve um utensílio de cozinha específico (`この鍋はスープを作るのに使います`), **`V(dicionário) + のに`** oferece a ponte mais limpa e natural do idioma — sem precisar de uma tradução travada de 'a fim de'.",
              "Note também como **`〜必要があります`** e **`〜なければなりません`** trabalham juntos como uma dupla educada na vida cívica e no trabalho. Quando a bibliotecária diz **`利用カードを作る必要があります`** ('É necessário fazer um cartão de usuário'), ela soa calma, informativa e acolhedora. Quando acrescenta **`二週間以内に返さなければなりません`** ('Os livros devem ser devolvidos dentro de duas semanas'), ela apresenta a norma oficial com clareza firme — e quando tranquiliza Leo com **`お支払いの必要はありません`** ('Não há necessidade de pagar!'), usa a forma nominal de `必要` para deixá-lo completamente à vontade.",
              "E lembre-se do nosso atalho informal **`〜なきゃ`** sempre que sair do modo biblioteca e voltar a conversar com amigos como Mika: **`早めにホテルを予約しなきゃ！`** ('Tenho que reservar o hotel com antecedência!') carrega exatamente a mesma obrigação em duas sílabas leves!",
              "Repare também em como a **obrigação negativa vs. ausência de necessidade** fica limpa lado a lado no N4: **`〜必要はありません`** ('não há necessidade de ~') é o primo elegante e profissional do **`〜なくてもいいです`** da Lição 37 ('você não precisa ~'). Ambos dão total liberdade ao ouvinte — mas `お支払いの必要はありません` ('não é necessário pagar') ou `そんなに急ぐ必要はありません` ('não há necessidade de tanta pressa') eleva imediatamente o seu tom em repartições públicas, lojas e e-mails de trabalho. Junte isso ao `のに` de propósito e ao formal `なければならない`, e você conseguirá ler qualquer formulário, folheto ou guia no Japão com total facilidade.",
            ],
          },
          {
            title: "Necessidade Educada em Repartições e Escritórios (必要がある & なければならない)",
            items: [
              {
                en: "Precisamos de um pouco mais de tempo para o novo projeto.",
                literal: "Novo projeto-para, mais um-pouco tempo necessário é.",
              },
              {
                en: "Devemos entregar o relatório até sexta-feira da semana que vem.",
                literal: "Semana-que-vem-de sexta-feira-até relatório entregar-devemos.",
              },
              {
                en: "Não há necessidade de se preocupar tanto assim!",
                literal: "Tanto-assim preocupar-necessidade não-existe-viu.",
              },
            ],
          },
          {
            title: "No Balcão de Recepção da Biblioteca de Musashino",
            location: "Biblioteca Central de Musashino · Balcão do 1º andar",
            lines: [
              {
                speaker: "Leo",
                en: "Com licença, é minha primeira vez aqui — preciso de um cartão para pegar livros emprestados?",
              },
              {
                speaker: "Bibliotecária",
                en: "Sim, é necessário fazer um cartão de usuário. Você tem algum documento que comprove seu nome e endereço?",
              },
              {
                speaker: "Leo",
                en: "Sim, tenho meu cartão de residência! Ah, tem algum custo?",
              },
              {
                speaker: "Bibliotecária",
                en: "Não, é gratuito, então não há necessidade de pagar. Os livros devem ser devolvidos dentro de duas semanas, então por favor fique atento a isso.",
              },
            ],
            punchline:
              "Cinco minutos depois, Leo segurava um reluzente cartão da Biblioteca de Musashino — e logo pegou emprestados dois livros graduados de contos em japonês.",
          },
          {
            title: "Planejando o Orçamento de Uma Viagem de Fim de Semana no Kissaten Kohaku",
            location: "Kissaten Kohaku · Espalhando folhetos de trem",
            lines: [
              {
                speaker: "Mika",
                en: "Uau, você fez o cartão da biblioteca! Ah, este guia turístico é super prático para planejar nossa próxima viagem.",
              },
              {
                speaker: "Leo",
                en: "É sim! Mas para ir a Kanazawa de Shinkansen custa bastante dinheiro, né. Tenho que reservar o hotel com antecedência!",
              },
              {
                speaker: "Mika",
                en: "Ainda faltam dois meses, então não há necessidade de se apressar tanto! Vamos procurar com calma.",
              },
            ],
            punchline:
              "Guias gratuitos da biblioteca + orçamento tranquilo com `必要はない` = viagem a Kanazawa oficialmente marcada no calendário.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "para fazer ~, a fim de fazer ~",
        note: "Combina com 便利, 役に立つ, 使う, かかる, 必要",
      },
      {
        meaning: "necessário, preciso",
        note: "[Substantivo] が必要です = [Substantivo] é necessário",
      },
      {
        meaning: "precisar fazer ~ / não haver necessidade de fazer ~",
        note: "V(dicionário) + 必要がある",
      },
      {
        meaning: "dever / ter que fazer ~ (formal / oficial)",
        note: "Contração falada informal: 〜なきゃ",
      },
      {
        meaning: "confirmar, verificar, conferir",
        note: "住所を確認する = verificar o endereço",
      },
      {
        meaning: "cartão de residência (para residentes estrangeiros)",
        note: "Documento essencial no Japão para bancos, celulares e bibliotecas",
      },
      {
        meaning: "gratuito, sem custo",
        note: "Oposto: 有料 (ゆうりょう, pago)",
      },
      {
        meaning: "dentro de [prazo/quantidade]",
        note: "二週間以内に = dentro de duas semanas",
      },
      {
        meaning: "um pouco mais cedo, com antecedência",
        note: "早めに予約する = reservar com antecedência",
      },
      {
        meaning: "em detalhes, minuciosamente",
        note: "詳しく調べる = investigar em detalhes",
      },
    ],
    miniChecks: {
      "l62-check-noni-purpose": {
        prompt: "Qual frase usa のに para expressar PROPÓSITO / UTILIDADE ('para fazer ~')?",
        choices: [
          "一生懸命勉強したのに、テストに落ちた。",
          "このナイフはパンを切るのに使います。",
          "日曜日なのに、会社へ行かないといけない。",
          "高いのに、すぐ壊れてしまった。",
        ],
        explanation:
          "V(dic) + のに + 使う / 便利 / かかる / 必要 expressa propósito ou utilidade ('usado para cortar pão').",
      },
      "l62-check-hitsuyou-verb": {
        prompt: "Como se diz 'Não há necessidade de se preocupar (心配する)' usando 必要?",
        choices: [
          "心配して必要はありません。",
          "心配するが必要はありません。",
          "心配する必要はありません。",
          "心配した必要はありません。",
        ],
        explanation:
          "Conecte a forma simples de dicionário diretamente antes de 必要はありません: 心配する必要はありません.",
      },
      "l62-check-nakereba": {
        prompt: "Qual forma é o equivalente formal/oficial de 返さないといけません ('deve devolver')?",
        choices: [
          "返さなければなりません。",
          "返すなければなりません。",
          "返してなければなりません。",
          "返したなければなりません。",
        ],
        explanation: "Transforme a forma ない (返さない) em sua forma ば (返さなければ) + なりません.",
      },
      "l62-check-nakya": {
        prompt: "Mika manda mensagem para Leo: そろそろ出かけなきゃ！ Qual forma completa 〜なきゃ está contraindo?",
        choices: ["出かけなくてもいい", "出かけなければならない / いけない", "出かけたばかり", "出かける必要がある"],
        explanation: "Na conversa informal, 〜なければいけない / ならない se contrai com clareza para 〜なきゃ!",
      },
    },
    takeaway:
      "Use V(dicionário) + のに com predicados de utilidade, custo, tempo e necessidade (便利, 使う, かかる, 必要) para indicar propósito ('para fazer ~'); expresse necessidade objetiva ou ausência dela com [Subst.] が必要 e V(dicionário) + 必要がある / 必要はない; e reconheça a obrigação formal 〜なければいけない / 〜なければならない ao lado de sua versão falada leve 〜なきゃ — dando a você domínio completo sobre utilidade cotidiana, orçamentos, regras de biblioteca, papelada cívica e obrigações de trabalho sem nunca confundir o のに de propósito com o のに de contraste frustrado em conversas reais em Tóquio, visitas a bibliotecas, planos de viagem ou provas do JLPT N4.",
    practiceTools: [
      {
        action: "Diferencie のに de propósito vs. のに de contraste",
        reason: "Veja como a segunda metade da frase revela qual のに está em ação.",
      },
      {
        action: "Revise vocabulário prático cívico e de biblioteca",
        reason: "Pratique as leituras de 確認, 無料, 以内 e 必要.",
      },
    ],
  },

  "commands-nasai-and-na": {
    status: "draft",
    hook: {
      setting:
        "10h05 · Fazendo um simulado do JLPT em um encontro de estudos em Kichijōji, depois passando por uma obra na rua a caminho do almoço",
      text: "Leo abre seu caderno de simulado do N4 e vê uma instrução direta no topo de cada página: **`正しい答えを選びなさい`** ('Escolha a resposta correta'). Duas horas depois, caminhando para o almoço, ele avista uma placa amarela chamativa de obra gritando **`入るな！`** ('NÃO ENTRE!'). Nenhuma das duas usa os polidos `〜てください` ou `〜ないでください`! Bem-vindo aos **comandos diretos em japonês**: o firme e instrutivo **`V(radical ます) + なさい`** (usado em provas, por pais, professores e mais velhos carinhosos como Kenji-san) e o seco e urgente **`V(dicionário) + な`** (usado em placas de perigo, beiras de quadra e avisos dramáticos de anime). Conhecer os dois faz você ler placas como um nativo — e evita que você dê bronca em um desconhecido sem querer!",
    },
    sections: {
      "firm-guidance-nasai": {
        heading: "Instrução Firme e Cuidadosa: V(radical ます) + なさい",
        blocks: [
          {
            paragraphs: [
              "Montar **`〜なさい`** é uma das conjugações mais fáceis do japonês: pegue o **radical `ます`** de QUALQUER verbo (`食べます` → `食べ`, `書きます` → `書き`, `します` → `し`, `来ます` → `き`) e encaixe **`なさい`**!\n• **`早く寝なさい`** ('Vá dormir cedo!')\n• **`よく聞きなさい`** ('Ouça com atenção!')\n• **`次の質問に答えなさい`** ('Responda às perguntas a seguir.')\n• **`ゆっくり休みなさい`** ('Descanse bastante!')",
              "Repare na **hierarquia social** inconfundível embutida em **`〜なさい`**! Ele vem do verbo honorífico `なさる` ('fazer'), mas no japonês moderno é estritamente uma **orientação de cima para baixo**:\n1. **Pais para filhos** (`手を洗いなさい` — 'Lave as mãos!')\n2. **Professores e instruções de prova** (`鉛筆で書きなさい` — 'Escreva a lápis.')\n3. **Mais velhos/mentores carinhosos para frequentadores mais jovens** — exatamente como Kenji-san dizendo a Leo `温かいお茶を飲んで落ち着きなさい` ('Tome um chá quente e relaxe!').",
              "Como **`〜なさい`** carrega a energia de 'sou a autoridade / o mais velho orientando você', **NUNCA use `〜なさい` com seu chefe, colega de trabalho, atendente de loja ou desconhecido!** Até com um amigo da sua idade, `〜なさい` soa como se você estivesse brincando de ser a mãe dele. Use-o para ler instruções de prova, entender pais e mentores, e guarde **`〜てください`** / **`〜ていただけませんか`** para os seus próprios pedidos educados!",
            ],
          },
          {
            title: "Onde Você Realmente Encontra 〜なさい no Japão",
            items: [
              {
                en: "Leia o texto a seguir e responda às perguntas.",
                literal: "Próximo texto lendo, pergunta-a responda-nasai.",
                note: "A frase nº 1 impressa em provas e exercícios escolares no Japão!",
              },
              {
                en: "Quando voltar da rua para casa, lave as mãos imediatamente.",
                literal: "Fora-de voltar-quando, imediatamente mãos lave-nasai.",
                note: "Lembrete clássico de pais para filhos.",
              },
              {
                en: "Como você está resfriado, vá dormir cedo hoje, tá bom?",
                literal: "Resfriado está-porque, hoje cedo durma-nasai-né.",
                note: "Adicionar ね suaviza なさい, transformando-o em um conselho carinhoso de alguém mais velho.",
              },
            ],
          },
        ],
      },
      "prohibitive-na": {
        heading: "'NÃO!' Direto e Placas Urgentes de Perigo: V(dicionário) + な",
        blocks: [
          {
            paragraphs: [
              "Agora olhe para aquela placa amarela chamativa de obra: **`入るな！`** ('NÃO ENTRE!'). Anexar um **`な`** curto e seco diretamente à **forma simples de DICIONÁRIO** de QUALQUER verbo cria o **comando proibitivo mais forte e direto do Japão ('NÃO faça V!')**:",
              "• **`触るな！`** ('NÃO TOQUE!')\n• **`走るな！`** ('NÃO CORRA!')\n• **`忘れるな！`** ('NÃO ESQUEÇA!')\n• **`諦めるな！`** ('NÃO DESISTA!' — grito adorado nos esportes e em animes!)\n• **`無理をするな`** ('Não exagere / não se esforce demais!')",
              "ESPERA — pegue o **contraste CRÍTICO de pronúncia e gramática** para NUNCA confundir o **`な` proibitivo** com o amigável **`なあ`** ou com o informal **`〜な` (abreviação de `なさい`)**:\n• **Forma de dicionário + `な！` seco e descendente** = **NÃO FAÇA!** (`食べるな！` — Não coma!; `行くな！` — Não vá!)\n• **Radical `ます` + `な` suave** = **abreviação informal de `なさい` = FAÇA!** (`早く寝なよ` — 'Vá dormir cedo, tá?' vindo de `寝なさい`!).\nVeja os dois lado a lado: **`寝るな！`** (forma de dicionário = 'NÃO durma!') vs. **`寝な！`** (radical `ます` = 'Vá dormir!'). Um único kana (`る`) transforma 'Não durma!' em 'Vá dormir!' — que detalhe incrível para notar cedo!",
            ],
          },
          {
            title: "Nunca Use 〜なさい nem V(dic) + な Com Iguais em Situação Polida, Atendentes ou Chefes!",
            wrong: {
              literal:
                "Dando bronca no chefe como se fosse criança e latindo uma placa de perigo para um atendente de loja!",
            },
            right: {
              en: "Buchō, por favor, sente-se aqui. Com licença, por favor não se esqueça, tá bom?",
            },
            explanation:
              "なさい é de cima para baixo (professores, pais, mais velhos, provas) e V(dic) + な é proibição seca (placas de perigo, avisos urgentes, torcida esportiva). Para pedidos educados a adultos, fique sempre com 〜てください / 〜ないでください / お〜ください.",
          },
          {
            title: "Identificando o Proibitivo V(dicionário) + な em Placas, Esportes e Dramas",
            items: [
              {
                en: "Perigo! Não ultrapasse esta linha!",
                literal: "Perigo! Esta linha-de dentro-para entrar-NÃO!",
              },
              {
                en: "Não desista até o fim! Você com certeza consegue vencer!",
                literal: "Fim-até desistir-NÃO! Com-certeza pode-vencer!",
                note: "Nos esportes e na torcida, 諦めるな！ é super caloroso e encorajador!",
              },
              {
                en: "Está quente, então não toque na chaleira!",
                literal: "Quente-porque, chaleira-em tocar-NÃO-ei!",
                note: "Aviso urgente de segurança em que a rapidez vem antes da polidez!",
              },
            ],
          },
        ],
      },
      "command-register-map": {
        heading: "O Mapa Completo de Registros de Pedidos e Comandos em Japonês",
        blocks: [
          {
            paragraphs: [
              "Afaste o olhar e admire toda a escada de polidez que você já domina da Lição 27 até a Lição 63:\n• **Pedido ultrapolido**: `〜ていただけませんか` / `お〜ください`\n• **Pedido polido padrão**: `〜てください` / `〜ないでください`\n• **Pedido informal entre amigos**: `〜てね` / `〜ないでね`\n• **Orientação firme de cima para baixo**: `V(radical ます) + なさい` (provas, pais, mentores)\n• **Proibição direta e urgente**: `V(dicionário) + な！` (placas de perigo, emergências, torcida esportiva).",
              "Ter toda a escada em um único olhar garante que você entenda qualquer placa, enunciado de prova, cena de série e aviso de amigo — escolhendo sempre o degrau exato de polidez quando for a sua vez de falar!",
            ],
          },
          {
            title: "Atenção à Virada de Um Único Kana: 寝るな！ vs. 寝な！",
            body: "• **`V(dicionário) + な`** = **NÃO FAÇA!** (`食べるな！`, `走るな！`, `忘れるな！`)\n• **`V(radical ます) + なさい`** (informal curto: `Vます + な`) = **FAÇA!** (`食べなさい` / `食べな`, `早く寝なさい` / `早く寝な`)",
          },
        ],
      },
      "practice-exam-and-walk-scene": {
        heading: "Manhã de Simulado e Placas de Zona de Obra",
        blocks: [
          {
            paragraphs: [
              "Acompanhe Leo do seu simulado de N4 no sábado até uma rua movimentada de Kichijōji — observando `なさい`, `な` e `てください` aparecerem cada um em seu habitat natural exato.",
              "Note uma nuance cultural extra ao ler as duas cenas: em estádios esportivos japoneses, torcidas e discursos motivacionais de anime, o proibitivo **`V(dicionário) + な！`** na verdade soa **apaixonado e encorajador** — como **`負けるな！`** ('Não perca!'), **`諦めるな！`** ('Não desista!') ou Mika provocando Leo com **`そんな暗い顔をするなよ！`** ('Ah, não faz essa cara triste!'). Adicionar **`よ`** no final (`するなよ`, `忘れるなよ`) suaviza uma placa de aviso seca, transformando-a em uma brincadeira calorosa e companheira entre amigos próximos.",
              "Enquanto isso, mantenha **`V(radical ます) + なさい`** estritamente na sua faixa real de uso: enunciados impressos de prova (`選びなさい`, `答えなさい`), pais orientando filhos (`早く寝なさい`) e mentores mais velhos afetuosos como Kenji-san (`お茶を飲んで落ち着きなさい`). Reconhecer as duas formas instantaneamente — sem jamais direcioná-las a um chefe ou atendente de loja — é marca de verdadeira fluência cultural no N4! E lembre-se do pequeno espelho de um único kana que vimos antes: **`寝るな！`** (forma de dicionário + `な`) grita 'NÃO durma!', enquanto **`寝な！`** (radical `ます` + `な`, abreviado de `寝なさい`) diz carinhosamente a um amigo cansado 'Vá dormir!' — uma diferença de um único kana que vale ouro.",
            ],
          },
          {
            title: "Dentro do Encontro de Estudos do Simulado N4",
            location: "Sala de Estudos Comunitária de Kichijōji · 10h05",
            lines: [
              {
                speaker: "Professor",
                en: "Muito bem, vamos começar a prova. Leiam a folha de questões com atenção e escolham uma resposta correta.",
              },
              {
                speaker: "Leo (sussurrando depois)",
                en: "Ufa, terminei! A última questão estava realmente difícil…",
              },
              {
                speaker: "Mika",
                en: "Bom trabalho! Olha, não faz essa cara triste, não! Com certeza você passou!",
              },
              {
                speaker: "Leo",
                en: "Ahaha, obrigado! Sem ficar preocupado até sair o resultado, vamos comer um almoço gostoso!",
              },
            ],
            punchline: "O brincalhão 暗い顔をするなよ ('Não faz essa cara triste!') de Mika animou Leo na hora.",
          },
          {
            title: "Passando Pela Zona de Obras na Rua",
            location: "Rua Lateral em Kichijōji · 12h15",
            lines: [
              {
                speaker: "Leo",
                en: "Ah, consigo ler aquela placa amarela ali! Está escrito 'Perigo! Não entre aqui!'",
              },
              {
                speaker: "Mika",
                en: "É mesmo! Está em obras. Naquela placa branca ali do outro lado está escrito educadamente: 'Por favor, desça da bicicleta para passar.'",
              },
              {
                speaker: "Leo",
                en: "Que demais — lugares perigosos usam um curto 'Não entre!', enquanto avisos comuns usam 'por favor, faça ~!'",
              },
            ],
            punchline:
              "Até um desvio qualquer de obra na calçada de Tóquio virou um livro de gramática ao vivo super nítido.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "Faça ~ (instrução firme de cima para baixo)",
        note: "V(radical ます) + なさい; provas, pais, mais velhos",
      },
      {
        meaning: "Não faça ~! (proibição seca / perigo)",
        note: "Contraste com o informal V(radical ます) + な = Faça ~!",
      },
      {
        meaning: "escolher, selecionar",
        note: "答えを選びなさい = Escolha a resposta",
      },
      {
        meaning: "texto, trecho, frases",
        note: "次の文章を読んで = Leia o texto a seguir",
      },
      {
        meaning: "perigo, perigoso",
        note: "Impresso em vermelho/amarelo em placas de aviso por toda parte",
      },
      {
        meaning: "em obras, em construção",
        note: "工事 (obra) + 中 (em andamento)",
      },
      {
        meaning: "folha de questões da prova",
        note: "用紙 (ようし) = formulário / folha de papel",
      },
      {
        meaning: "resultado, desfecho",
        note: "テストの結果 = resultado da prova",
      },
      {
        meaning: "chaleira",
        note: "熱いから触るなよ = Está quente, então não toque!",
      },
      {
        meaning: "passar por, atravessar",
        note: "自転車から降りて通ってください",
      },
    ],
    miniChecks: {
      "l63-check-nasai-form": {
        prompt: "Como um enunciado de prova diz 'Escreva (書く) seu nome aqui' usando なさい?",
        choices: [
          "ここに名前を書くなさい。",
          "ここに名前を書いてなさい。",
          "ここに名前を書きなさい。",
          "ここに名前を書かなさい。",
        ],
        explanation: "なさい sempre se conecta ao radical ます (書き + なさい → 書きなさい).",
      },
      "l63-check-prohibitive-na": {
        prompt: "O que significa a placa de aviso ここに車を止めるな！?",
        choices: [
          "Por favor, estacione seu carro aqui.",
          "Não estacione seu carro aqui!",
          "Você pode estacionar seu carro aqui.",
          "Será que dá para estacionar aqui?",
        ],
        explanation: "Forma simples de dicionário (止める) + な cria uma proibição seca: 'Não estacione aqui!'",
      },
      "l63-check-contrast-flip": {
        prompt: "Compare 寝るな！ e 寝な！ — qual é a diferença?",
        choices: [
          "Ambos significam 'Vá dormir!'",
          "寝るな！ significa 'NÃO durma!' (dic + な), enquanto 寝な！ significa 'Vá dormir!' (abreviação de 寝なさい).",
          "Ambos significam 'Não durma!'",
          "寝るな！ é mais educado que 寝な！",
        ],
        explanation:
          "Forma de dicionário + な = NÃO FAÇA (寝るな!); radical ます + な = FAÇA informal (寝な!, abreviado de 寝なさい).",
      },
      "l63-check-register": {
        prompt: "Qual situação é APROPRIADA para usar 〜なさい?",
        choices: [
          "Pedir ao gerente do departamento para revisar um arquivo",
          "Pedir um café gelado a um atendente de cafeteria",
          "Um caderno de prova instruindo os alunos a lerem um texto",
          "Pedir informações de caminho para a estação a um desconhecido",
        ],
        explanation:
          "なさい é orientação de cima para baixo (provas, professores, pais, mais velhos) — nunca o use com chefes, atendentes ou desconhecidos.",
      },
    },
    takeaway:
      "Reconheça imediatamente as duas formas de comando direto: V(radical ます) + なさい para orientação firme de cima para baixo (provas, pais, mais velhos carinhosos) e V(dicionário) + な para proibições secas (placas de perigo, avisos urgentes de segurança e gritos animados de torcida) — mantendo 〜てください e 〜ていただけませんか para seus próprios pedidos educados a adultos, colegas, atendentes e chefes, para ler qualquer placa sem esforço enquanto acerta sempre o tom respeitoso em qualquer ambiente de Tóquio.",
    practiceTools: [
      {
        action: "Pratique radicais ます vs. formas de dicionário",
        reason: "Manter o radical ます (寝な) e a forma de dicionário (寝るな) afiados evita inversões hilárias.",
      },
      {
        action: "Revise vocabulário de placas de rua e provas",
        reason: "Confira as leituras de 危険, 工事中, 文章 e 選ぶ.",
      },
    ],
  },

  "possibility-certainty-hazu": {
    status: "draft",
    hook: {
      setting:
        "16h20 · Mesa de escritório de Leo, atualizando a caixa de entrada nervosamente depois de enviar seu primeiro rascunho de apresentação em japonês para Buchō Takahashi",
      text: "Dez minutos se passaram sem nenhuma resposta de Buchō Takahashi, e o cérebro de Leo está percorrendo todo o **Medidor de Certeza** do japonês! Com 40% de confiança: 'Talvez ele ainda não tenha visto' (**`まだ見ていないかもしれない`**). Com 80% de confiança: 'Com certeza ele está ocupado em reunião' (**`きっと会議中だ`**). Com 90% de certeza lógica: 'Ele *deve* ter recebido o e-mail — conferi o endereço duas vezes!' (**`届いているはずだ`**). E com 0% de impossibilidade lógica: 'Não tem *a menor chance* de eu ter mandado para a pessoa errada!' (**`間違えたはずがない`**). Domine **`かもしれない`**, **`きっと`**, **`はずだ`** e **`はずがない`** hoje, e você conseguirá expressar cada nuance de dúvida, lógica e confiança com clareza.",
    },
    sections: {
      "maybe-kamoshirenai": {
        heading: "'Talvez / Pode Ser' Cauteloso: 〜かもしれない (Falado 〜かも)",
        blocks: [
          {
            paragraphs: [
              "Sempre que algo for **possível (~30–50% de chance)** — talvez chova, talvez Leo tenha esquecido a carteira, talvez Buchō esteja em reunião — anexe **`かもしれません`** (simples: **`かもしれない`**; informal leve: **`かも！`**) diretamente às **formas simples**!",
              "Atenção à regra exata de conexão — lembre-se da nossa **regra do `か`** de `かどうか` e `かな` (**substantivos e adjetivos な PERDEM o `だ`!**):\n• **Verbo**: `雨が降るかもしれません` ('Talvez chova'), `もう帰ったかもしれません` ('Talvez ele já tenha ido para casa')\n• **Adjetivo い**: `この靴は少し高いかもしれません` ('Estes sapatos talvez sejam um pouco caros')\n• **Adjetivo な**: `明日は暇かもしれません` ('Amanhã talvez eu esteja livre' — sem `だ`!)\n• **Substantivo**: `今日は休みかもしれません` ('Talvez esteja fechado hoje' — sem `だ`!).",
              "Repare também em como **`〜かもしれません`** soa educado e modesto ao suavizar uma opinião ou um aviso delicado! Dizer **`ちょっと難しいかもしれません`** ('Talvez seja um pouco difícil') soa muito mais acolhedor e diplomático em um escritório japonês do que declarar secamente `無理です！` ('Impossível!').",
            ],
          },
          {
            title: "Expressando Possibilidade Com 〜かもしれません / 〜かも",
            items: [
              {
                en: "Talvez chova à tarde, então vamos levar guarda-chuva.",
                literal: "Tarde chuva cair-pode-ser-porque, guarda-chuva levar-vamos.",
              },
              {
                en: "Ah, talvez eu tenha esquecido meu celular no trem!",
                literal: "Ah, trem-no celular esqueci-pode-ser!",
              },
              {
                en: "Aquela loja é famosa, então talvez esteja cheia hoje!",
                literal: "Aquela loja popular-porque, hoje cheia-pode-ser-viu.",
                note: "O informal かも (abreviação de かもしれない) aparece o tempo todo na fala diária em Tóquio!",
              },
            ],
          },
        ],
      },
      "logical-expectation-hazu-da": {
        heading: "Certeza Lógica ('Deve Ser / Era Para Ser'): 〜はずだ",
        blocks: [
          {
            paragraphs: [
              "Agora gire o medidor de certeza para **90% com base em lógica sólida ou fatos**! **`〜はずです`** (simples: **`〜はずだ`**) significa **'Deve ser ~ / É para ser ~ / Tenho certeza lógica de que ~'** — porque você tem um motivo claro (um horário, um recibo, um fato que você conhece)!",
              "Como **`はず` (筈)** é um substantivo, as palavras se conectam logo antes dele como um modificador nominal comum:\n• **Verbo**: forma simples + **`はずです`** (`もうすぐ着くはずです` — 'Deve chegar a qualquer momento'; `昨日送ったはずです` — 'Eu devo ter enviado ontem')\n• **Adjetivo い**: mantém `い` (`この店はおいしいはずです` — 'Esta loja deve ser deliciosa!')\n• **Adjetivo な**: leva **`な`** (`彼は日本が好きなはずです` — 'Ele deve gostar do Japão!')\n• **Substantivo**: leva **`の`** (`明日は休みのはずです` — 'Amanhã é para ser feriado / folga!').",
              "E observe uma virada super expressiva no passado: **`〜はずだったのに`** ('Era *para* ser ~, mas…!') captura a surpresa clássica quando a realidade quebra o plano: **`三時に着くはずだったのに、まだ来ない！`** ('Ele era para chegar às 3h, mas ainda não veio!'). *(Dica rápida: combine **`きっと`** 'com certeza' com `〜はずだ` ou `〜でしょう` ao animar alguém: **`きっと大丈夫なはずだよ！`** 'Com certeza vai ficar tudo bem!')*",
            ],
          },
          {
            title: "Use なはず (Adj. な) & のはず (Subst.) Antes de はずだ — E Tire だ Antes de かもしれない!",
            wrong: {
              literal: "Falta の antes do substantivo はず, e sobra だ antes de かもしれない.",
            },
            right: {
              en: "Amanhã é para ser feriado. Amanhã talvez seja feriado.",
            },
            explanation:
              "はず é um substantivo (portanto substantivos levam のはず e adjetivos な levam なはず). Já かもしれない dispensa o だ (休みかもしれない, 静かかもしれない).",
          },
        ],
      },
      "impossibility-hazu-ga-nai": {
        heading: "Impossibilidade Lógica ('Não Tem Como!'): 〜はずがない",
        blocks: [
          {
            paragraphs: [
              "Agora leve o medidor a **0% de impossibilidade lógica**: **`〜はずがありません`** (simples: **`〜はずがない`**) = **'Não tem como ~ / É impossível que ~!'**",
              "• **`鍵はさっきポケットに入れたから、ないはずがありません！`** ('Coloquei as chaves no bolso há um segundo, então não tem como não estarem lá!')\n• **`健司さんがそんなことを言うはずがないよ`** ('Não tem como Kenji-san dizer uma coisa dessas!')\n• **`毎日あんなに勉強したんだから、不合格のはずがない！`** ('Você estudou tanto todo dia, então não tem como ter reprovado!')",
              "Repare no contraste elegante entre **`〜ないはずだ`** ('NÃO deve ser ~' — esperando um resultado negativo, ex. `今日は雨が降らないはずだ` 'Não deve chover hoje') vs. **`〜はずがない`** ('NÃO TEM COMO ~' — negação lógica forte!). Ambos seguem exatamente as mesmas regras de conexão `の / な` antes de `はず`!",
            ],
          },
          {
            title: "Lógica e Impossibilidade Com 〜はずだ & 〜はずがない",
            items: [
              {
                en: "Enviei o e-mail agora há pouco, então já deve ter chegado.",
                literal: "Agora-pouco e-mail enviei-porque, já chegado-deve-ter.",
              },
              {
                en: "Não tem como o Leo errar um kanji tão fácil assim!",
                literal: "Tão fácil kanji, Leo errar-possibilidade-não-existe!",
              },
              {
                en: "Era para terminar às 5h, mas ainda sobrou trabalho!",
                literal: "5-horas-às terminar-era-para-embora, ainda trabalho resta.",
              },
            ],
          },
          {
            title: "O Medidor Japonês de Certeza (0% → 95%)",
            body: "• **0% (Não tem como!)**: `〜はずがない / はずがありません`\n• **30–50% (Talvez)**: `〜かもしれない / かも` (sem `だ`)\n• **80% (Com certeza!)**: `きっと〜でしょう / 〜よ`\n• **90% (Logicamente deve ser)**: `〜はずだ / はずです` (`なはず` para adj. な, `のはず` para substantivos)",
          },
        ],
      },
      "waiting-for-buchos-email": {
        heading: "Esperando o Feedback de Buchō Takahashi Sobre os Slides",
        blocks: [
          {
            paragraphs: [
              "Sente-se ao lado da mesa de Leo enquanto ele atualiza a caixa de entrada a cada doze segundos — vendo `かもしれない`, `きっと`, `はずだ` e `はずがない` transformarem o nervosismo do escritório em uma grande vitória.",
              "Antes de espiar a caixa de entrada de Leo, pegue um contraste super útil entre **`〜はずです`** e o **`〜でしょう`** da Lição 38! Ambos expressam forte confiança, mas vêm de **duas fontes diferentes**. **`〜でしょう`** ('provavelmente') é uma previsão geral ou palpite pessoal (`明日は晴れるでしょう` — 'Provavelmente vai fazer sol amanhã'). Já **`〜はずです`** ('deve ser / é para ser') SEMPRE se apoia em **lógica concreta, horários ou evidências que você já conhece** (`さっきメールを送ったので、もう届いているはずです` — 'Enviei o e-mail há um minuto, então logicamente já deve ter chegado!').",
              "Note também como **`もしかして`** ('por acaso / será que…') faz dupla naturalmente com **`〜かもしれません`** (`もしかして、何かミスがあったかもしれません` — 'Será que por acaso houve algum erro?'), enquanto **`きっと`** ('com certeza / aposto que!') eleva a confiança de forma calorosa ao encorajar um amigo (`きっとすぐいい返事が来ますよ！`). Dominar todos os quatro degraus do medidor de certeza faz você soar ponderado, lógico e genuinamente natural tanto no trabalho quanto entre amigos! Uma última dica: sempre que a realidade frustrar uma expectativa lógica sólida — como um pacote que era para ter chegado ontem ou uma reunião que era para terminar às 17h — combine **`はずだった`** com o **`のに`** da Lição 52 (`五時に終わるはずだったのに！`) para uma fluência de N4 instantânea e idiomática.",
            ],
          },
          {
            title: "Comparando かもしれない, きっと & はずだ em Situações do Dia a Dia",
            items: [
              {
                en: "Por acaso, a loja talvez esteja fechada hoje.",
                literal: "Por-acaso, hoje loja folga-pode-ser.",
              },
              {
                en: "Como você praticou tanto todo dia, com certeza deve ser muito bom nisso!",
                literal: "Todo-dia tanto praticou-porque, com-certeza habilidoso-deve-ser.",
                note: "O adjetivo な 上手 leva な antes de はず → 上手なはずです.",
              },
            ],
          },
          {
            title: "Atualizando a Caixa de Entrada às 16h25",
            location: "Escritório de Leo · Fileira de Mesas do 4º Andar",
            lines: [
              {
                speaker: "Leo",
                en: "Sato-san, mandei os slides da apresentação para o Buchō há pouco, mas ainda não veio resposta. Talvez tenha havido algum erro grande…",
              },
              {
                speaker: "Sato-san",
                en: "Fique tranquilo! Nós dois conferimos duas vezes, então não tem como haver um erro grande! O Buchō talvez só esteja em reunião agora.",
              },
              {
                speaker: "Leo",
                en: "Pensando bem, ele tinha uma reunião marcada a partir das 4h! Ufa, fiquei um pouco mais aliviado.",
              },
              {
                speaker: "Sato-san",
                en: "Olha, a reunião deve terminar às 5h, então com certeza já vai chegar uma ótima resposta!",
              },
            ],
            punchline:
              "Às 17h03, a caixa de entrada de Leo tocou com a resposta de Buchō: 'とてもわかりやすい！完璧です！' ('Super claro! Impecável!').",
          },
          {
            title: "Comemorando no Kissaten Kohaku",
            location: "Kissaten Kohaku · 18h10",
            lines: [
              {
                speaker: "Mika",
                en: "Uau, você foi elogiado pelo Buchō! Parabéns! Eu achava que com certeza ia dar tudo certo!",
              },
              {
                speaker: "Leo",
                en: "Obrigado! No começo fiquei nervoso achando que talvez fosse errar, então ainda bem que me preparei direitinho.",
              },
              {
                speaker: "Mika",
                en: "Isso aí, na apresentação oficial da semana que vem também vai dar tudo certo! Não tem como você esquecer de se preparar!",
              },
            ],
            punchline:
              "De um かも nervoso de 40% a uma comemoração 100% confiante — agora Leo tem todo o medidor japonês de certeza na ponta dos dedos.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "pode ser que ~, talvez ~",
        note: "Conecta-se a formas simples; substantivos e adj. な perdem だ",
      },
      {
        meaning: "deve ser ~, é para ser ~ (lógico)",
        note: "Adj. な leva なはず; substantivos levam のはず",
      },
      {
        meaning: "não tem como ~, é impossível que ~",
        note: "Negação lógica forte",
      },
      {
        meaning: "por acaso, será que…",
        note: "Combina naturalmente com 〜かもしれない",
      },
      {
        meaning: "apresentação, anúncio",
        note: "発表の資料 = slides/materiais de apresentação",
      },
      {
        meaning: "resposta, retorno",
        note: "返事が来る = chega uma resposta",
      },
      {
        meaning: "no meio de uma reunião",
        note: "Substantivo + 中 (ちゅう) = no meio de ~",
      },
      {
        meaning: "ficar nervoso, tenso",
        note: "発表の前は緊張します",
      },
      {
        meaning: "falhar, cometer um erro",
        note: "Oposto: 成功する (せいこうする, ter sucesso)",
      },
      {
        meaning: "a apresentação/prova real, para valer",
        note: "Contraste com 練習 (treino / prática)",
      },
    ],
    miniChecks: {
      "l64-check-kamo-noun": {
        prompt: "Como se diz 'Aquela pessoa talvez seja professor (先生)'?",
        choices: [
          "あの人は先生だかもしれません。",
          "あの人は先生かもしれません。",
          "あの人は先生のかもしれません。",
          "あの人は先生なかもしれません。",
        ],
        explanation: "Antes de かもしれない, substantivos e adjetivos な PERDEM o だ: 先生かもしれません.",
      },
      "l64-check-hazu-noun": {
        prompt: "Como se diz 'A estação deve ser perto (近く)' usando はずです?",
        choices: ["駅は近くはずだ。", "駅は近くのはずです。", "駅は近くだはずです。", "駅は近くなはずです。"],
        explanation: "近く é um substantivo, então se conecta ao substantivo はず com の: 近くのはずです.",
      },
      "l64-check-hazuganai": {
        prompt:
          "Seu amigo diz: 'Talvez a Mika tenha esquecido seu aniversário.' Você sabe que a Mika nunca esquece aniversários. Qual resposta se encaixa?",
        choices: [
          "ミカが忘れるはずです！",
          "ミカが忘れるはずがありません！",
          "ミカが忘れるかもしれません！",
          "ミカが忘れないはずがありません！",
        ],
        explanation: "Impossibilidade lógica forte ('Não tem como a Mika esquecer!') usa 〜はずがありません.",
      },
      "l64-check-hazudattanoni": {
        prompt: "O que significa パッケージは昨日届くはずだったのに、まだ来ません?",
        choices: [
          "O pacote talvez chegue ontem.",
          "O pacote era para ter chegado ontem, mas ainda não veio!",
          "Não tem como o pacote chegar.",
          "Por favor, envie o pacote ontem.",
        ],
        explanation:
          "はずだったのに expressa uma expectativa lógica no passado que não se cumpriu ('era para ~, mas...').",
      },
    },
    takeaway:
      "Ajuste seu nível exato de confiança com quatro marcadores nítidos de N4: 〜かもしれない (informal 〜かも, sem だ) para 30–50% de possibilidade, きっと para confiança calorosa, 〜はずだ (なはず / のはず) para 90% de expectativa lógica e 〜はずがない para 0% de impossibilidade lógica — e combine はずだったのに sempre que a realidade quebrar uma programação lógica, transformando palpites do dia a dia, atualizações de escritório e palavras amigas de apoio em um japonês de N4 natural e confiante.",
    practiceTools: [
      {
        action: "Inspecione かもしれない & はずだ em contexto",
        reason: "Veja como os marcadores de certeza se conectam com clareza a substantivos, adjetivos e verbos.",
      },
      {
        action: "Pratique vocabulário de trabalho e emoções do N4",
        reason: "Treine 発表, 返事, 緊張, 失敗 e 本番.",
      },
    ],
  },
};

export const WRAP_UPS_62_64 = {
  "purpose-and-necessity":
    "Forma de dicionário + のに pode expressar o propósito para o qual algo é usado ou necessário. [Substantivo] が必要 e forma de dicionário + 必要がある expressam necessidade; 必要はない expressa ausência de necessidade. 〜なければいけない e 〜なければならない expressam obrigação.",
  "commands-nasai-and-na":
    "Adicione なさい ao radical ます de um verbo para uma instrução firme, e な à forma de dicionário para uma proibição direta. Ambos dependem fortemente do contexto social; 〜てください e 〜ないでください são mais adequados para pedidos educados comuns.",
  "possibility-certainty-hazu":
    "〜かもしれない expressa possibilidade, enquanto きっと transmite confiança. 〜はずだ expressa uma expectativa baseada em um motivo; 〜はずがない expressa a convicção do falante de que algo é impossível. Substantivos usam の antes de はず e adjetivos な usam な.",
};

export const MEDIA_62_64 = {
  "purpose-and-necessity.hero": {
    alt: "Leo apresenta seu documento a uma bibliotecária no balcão iluminado da biblioteca de Musashino ao lado de livros e um caderno de orçamento de viagem",
    caption:
      "Um cartão de biblioteca é necessário para pegar livros emprestados (のに), junto com necessidade prática (必要) e obrigações (なければ).",
  },
  "purpose-and-necessity.section.purpose-usefulness-noni": {
    alt: "Um cartão de biblioteca repousa ao lado de pilhas de livros",
    caption: "A Segunda Face de のに: Propósito e Utilidade (V辞書形 + のに)",
  },
  "purpose-and-necessity.section.necessity-hitsuyou": {
    alt: "Documento de identidade e papéis sobre o balcão de uma biblioteca",
    caption: "Dizendo o Que Você Precisa: [Substantivo] が必要 & V(dicionário) + 必要がある",
  },
  "purpose-and-necessity.section.formal-obligation-nakereba": {
    alt: "Um jovem analisa documentos em uma mesa de biblioteca",
    caption: "Obrigação Formal e Padrão: 〜なければいけない / 〜なければならない",
  },
  "purpose-and-necessity.section.library-card-application-scene": {
    alt: "Um visitante conversa com uma bibliotecária",
    caption: "Fazendo o Primeiro Cartão de Biblioteca Japonês de Leo",
  },

  "commands-nasai-and-na.hero": {
    alt: "Leo faz um simulado em um encontro de estudos com um aviso amarelo de obra visível do lado de fora",
    caption: "Instruções de prova usam o firme なさい; um aviso de obra usa o direto な.",
  },
  "commands-nasai-and-na.section.firm-guidance-nasai": {
    alt: "Um mentor orienta um estudante em uma mesa",
    caption: "Instrução Firme e Cuidadosa: V(radical ます) + なさい",
  },
  "commands-nasai-and-na.section.prohibitive-na": {
    alt: "Um operário de obra alerta pedestres perto de uma barreira",
    caption: "'NÃO!' Direto e Placas Urgentes de Perigo: V(dicionário) + な",
  },
  "commands-nasai-and-na.section.command-register-map": {
    alt: "Um estudante conversa com duas pessoas em uma sala de aula",
    caption: "O Mapa Completo de Registros de Pedidos e Comandos em Japonês",
  },
  "commands-nasai-and-na.section.practice-exam-and-walk-scene": {
    alt: "Leo caminha ao lado de um canteiro de obras cercado",
    caption: "Manhã de Simulado e Placas de Zona de Obra",
  },

  "possibility-certainty-hazu.hero": {
    alt: "Leo verifica ansiosamente a caixa de entrada do notebook enquanto uma colega o tranquiliza e seu gerente está em reunião ao fundo",
    caption: "De talvez (かもしれない) passando pela expectativa lógica (はず) até a previsão confiante (きっと).",
  },
  "possibility-certainty-hazu.section.maybe-kamoshirenai": {
    alt: "Um jovem observa nuvens escuras de chuva",
    caption: "'Talvez / Pode Ser' Cauteloso: 〜かもしれない (Falado 〜かも)",
  },
  "possibility-certainty-hazu.section.logical-expectation-hazu-da": {
    alt: "Colegas de escritório analisam um relatório concluído",
    caption: "Certeza Lógica ('Deve Ser / Era Para Ser'): 〜はずだ",
  },
  "possibility-certainty-hazu.section.impossibility-hazu-ga-nai": {
    alt: "Um homem surpreso olha para uma mesa de escritório vazia",
    caption: "Impossibilidade Lógica ('Não Tem Como!'): 〜はずがない",
  },
  "possibility-certainty-hazu.section.waiting-for-buchos-email": {
    alt: "Um funcionário aguarda um gerente que revisa uma apresentação",
    caption: "Esperando o Feedback de Buchō Takahashi Sobre os Slides",
  },
};

export const META_62_64 = {
  "purpose-and-necessity": {
    title: "Propósito, Necessidade e Obrigação Formal (のに・必要がある・なければ)",
    subtitle: "Indicando utilidade/propósito com のに, necessidade com が必要 / 必要がある e o formal なければならない",
    summary:
      "Fazer um cartão de biblioteca japonês e planejar o orçamento de uma viagem de fim de semana mostra como のに significa 'para / a fim de' quando combinado com utilidade, junto de が必要, 必要がある e o formal なければならない.",
    focusPoints: [
      "Propósito / utilidade: V(dicionário) + のに (使う・便利だ・時間がかかる)",
      "Necessidade: 〜が必要 & 〜必要がある",
      "Obrigação formal: 〜なければいけない / 〜なければならない",
    ],
  },
  "commands-nasai-and-na": {
    title: "Comandos: Polidez Firme e Proibições Diretas (なさい・な)",
    subtitle: "Usando なさい para orientação firme (professores, pais, provas) e o proibitivo な para avisos urgentes",
    summary:
      "Ver instruções de prova (答えなさい) e uma placa de obra (入るな!) ensina a Leo quando o japonês pula てください para comandos diretos — e como não dar bronca em um desconhecido sem querer.",
    focusPoints: [
      "Instrução firme: V(radical ます) + なさい",
      "Proibição direta / aviso: V(dicionário) + な",
      "Checagem de registro: comparando なさい / な com てください / ないでください",
    ],
  },
  "possibility-certainty-hazu": {
    title: "Possibilidade, Certeza e Expectativas (かもしれない・きっと・はず)",
    subtitle:
      "Medindo a confiança de 'talvez' (かもしれない) a 'com certeza' (きっと) e o lógico 'deve ser' (はずだ / はずがない)",
    summary:
      "Tentar adivinhar se Buchō Takahashi gostou do rascunho dos slides de Leo percorre todo o medidor japonês de certeza — do cauteloso かもしれない ao lógico はずだ e ao confiante はずがない.",
    focusPoints: [
      "Possibilidade e forte confiança: 〜かもしれない & きっと",
      "Expectativa lógica: 〜はずだ ('deve ser...')",
      "Impossibilidade lógica: 〜はずがない ('não tem como...')",
    ],
  },
};
