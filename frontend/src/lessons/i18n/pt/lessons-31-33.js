// @ts-check

/**
 * Brazilian Portuguese (pt-BR) translations for Kōza Lessons 31–33:
 * - wants-and-intentions
 * - going-out-purpose-nagara
 * - comparing-everything-kichijoji
 *
 * Status: "draft" (AI-assisted translation pending human review).
 */

export const LESSONS_31_33 = {
  "wants-and-intentions": {
    status: "draft",
    hook: {
      setting: "14h45 · Olhando vitrines na Rua Comercial Sunroad, em Kichijōji, em um sábado ensolarado",
      text: "Leo encosta o nariz na vitrine de uma loja de câmeras antigas, hipnotizado por uma câmera analógica prateada superestilosa. 'Eu quero aquela câmera!', ele declara — e dois segundos depois: 'E quero ir a Quioto neste outono! Na verdade, pretendo comprar uma passagem de Shinkansen na semana que vem!' Em português, o mesmo verbo 'querer' dá conta tanto de *ter uma câmera* quanto de *fazer uma viagem*. O japonês separa isso de forma bem clara em dois padrões fáceis de memorizar: **`[Substantivo] がほしい`** (querer *ter* uma coisa) vs. **`V(radical ます) + たい`** (querer *fazer* uma ação) — e acrescenta **`つもりです`** quando um desejo vira um plano de verdade!",
    },
    sections: {
      "want-to-do-tai": {
        heading: "Querer Fazer Algo: V(radical ます) + たい",
        blocks: [
          {
            paragraphs: [
              "Quer comer lámen, visitar Quioto ou dormir até meio-dia? Pegue a forma educada `ます` de qualquer verbo, corte o **`ます`** e encaixe **`たいです`**:\n• `食べます` → **`食べたいです`** ('Quero comer')\n• `行きます` → **`行きたいです`** ('Quero ir')\n• `買います` → **`買いたいです`** ('Quero comprar')\n• `会います` → **`会いたいです`** ('Quero encontrar / Estou com saudade!')",
              "Aqui vai a melhor notícia sobre **`〜たい`**: no instante em que você adiciona `たい`, a palavra inteira **se transforma em um adjetivo い regular!** Isso significa que você já conhece todas as quatro formas dela desde a Lição 20:\n• **Presente afirmativo**: `行きたいです` (Quero ir)\n• **Presente negativo**: **`行きたくないです`** (Não quero ir)\n• **Passado afirmativo**: **`行きたかったです`** (Eu queria ir)\n• **Passado negativo**: **`行きたくなかったです`** (Eu não queria ir)",
              "Dica bônus de partícula: com `〜たい`, você pode marcar o objeto com **`を` ou `が`**! Tanto `ラーメンを食べたいです` quanto `ラーメンが食べたいです` são 100% gramaticais — usar `が` coloca um pequeno holofote extra na vontade ('É *lámen* que estou com vontade de comer!'), enquanto `を` mantém o foco na ação. (Para verbos que usam `に` ou `へ`, como `京都へ行きたいです` ou `友達に会いたいです`, mantenha `に` / `へ` normalmente!)",
            ],
          },
          {
            title: "Expressando Desejos com V(radical ます) + たい",
            items: [
              {
                en: "Quero ir a Quioto neste outono.",
                literal: "Deste-ano outono, Quioto-para ir-quero.",
              },
              {
                en: "Como está frio hoje, quero comer lámen quentinho.",
                literal: "Hoje quanto-a frio-porque, quente lámen (holofote) comer-quero.",
                note: "が destaca a vontade; を é igualmente correto!",
              },
              {
                en: "Estou cansado, então não quero ir a lugar nenhum hoje.",
                literal: "Fiquei-cansado-porque, hoje lugar-nenhum-para ir-quero-não.",
                note: "たい conjuga exatamente como um adjetivo い → たくないです!",
              },
              {
                en: "Quando era criança, eu queria ser piloto.",
                literal: "Criança-de época, piloto-em tornar-me-queria.",
              },
            ],
          },
        ],
      },
      "want-a-thing-ga-hoshii": {
        heading: "Querer Ter Algo: [Substantivo] がほしい (e 〜たがる na Terceira Pessoa)",
        blocks: [
          {
            paragraphs: [
              "Quando você quer uma **coisa física, um bichinho de estimação ou um substantivo abstrato** (não uma ação) — uma câmera, férias, mais tempo, um cachorro — *não* use `たい`! Em vez disso, use o **adjetivo い `ほしい` (欲しい)** com **`が`**: **`[Substantivo] がほしいです`**!",
              "• `新しいカメラがほしいです` ('Quero uma câmera nova')\n• `もっと時間がほしいです` ('Quero mais tempo')\n• `何もほしくないです` ('Não quero nada' — negativo regular de adjetivo い!)\n• `ずっとこの本がほしかったんです` ('Eu queria este livro há muito tempo!')",
              "Agora pegue uma nuance cultural famosa do japonês: **`たい` e `ほしい` expressam *sentimentos internos* que só VOCÊ pode sentir diretamente!** Por isso, você os usa livremente para **si mesmo** (`私は〜たいです`) e em **perguntas diretas a um amigo** (`何を食べたいですか` — 'O que você quer comer?'). Mas, ao falar de uma **terceira pessoa** (como Mika ou Kenji-san), o japonês evita afirmar os pensamentos privados dela como fatos secos. Em vez disso, ou você cita o que ela disse (`ミカさんは行きたいと言っています` — 'Mika diz que quer ir'), ou adiciona **`〜たがっています`** ('mostra sinais de querer ~', de `〜たがる`!), ou suaviza com `ようです / みたいです`. Por exemplo: `もちは外に出たがっています` ('Mochi está dando sinais de que quer sair lá fora!').",
            ],
          },
          {
            title: "Nunca Use ほしい Diretamente com um Verbo (nem たい Diretamente com um Substantivo)!",
            wrong: {
              literal: "Trocar a palavra de desejo para substantivos ほしい pelo sufixo de desejo para verbos たい.",
            },
            right: {
              en: "Quero ir a Quioto. Quero uma câmera nova.",
            },
            explanation:
              "Querer FAZER uma ação = V(radical ます) + たいです (行きたいです). Querer TER um substantivo = [Substantivo] がほしいです (カメラがほしいです).",
          },
        ],
      },
      "plans-and-intentions-tsumori": {
        heading: "Transformando Desejos em Planos: V(dicionário / ない) + つもりです",
        blocks: [
          {
            paragraphs: [
              "Sonhar acordado com `たい` é divertido, mas cedo ou tarde um desejo evolui para um **plano concreto ou intenção firme**: 'Pretendo estudar fora no ano que vem', 'Pretendo fazer o JLPT em dezembro', 'Não pretendo comprar um carro'. Conheça **`つもりです`**!",
              "Anexar `つもりです` é refrescantemente simples — basta usar a **forma de dicionário simples** (para planos afirmativos) ou a **forma negativa simples `ない`** (para planos de *não* fazer algo):\n• **Pretender fazer**: **`V(dicionário) + つもりです`** → `週末に京都へ行くつもりです` ('Pretendo ir a Quioto neste fim de semana')\n• **Pretender NÃO fazer**: **`V(forma ない) + つもりです`** → `今日はお酒を飲まないつもりです` ('Pretendo não beber álcool hoje')\n• **Não ter intenção de (mais suave)**: `行くつもりはありません` ('Não tenho intenção de ir').",
              "Ouça a diferença entre `行きたいです` e `行くつもりです`! `京都へ行きたいです` significa 'Eu adoraria ir a Quioto algum dia' (um desejo — talvez você nem tenha pesquisado o preço do trem). `京都へ行くつもりです` significa 'Eu realmente pretendo ir a Quioto' (um plano concreto já se formando na sua cabeça). Note também: assim como `たい`, evite perguntar ao seu chefe `部長は何をするつもりですか` — pode soar meio interrogativo ('O que exatamente o senhor pretende fazer?!'). Com superiores, `ご予定はいかがですか` ('Quais são os seus planos?') é muito mais suave!",
            ],
          },
          {
            title: "Desejo vs. Posse vs. Plano — Três Fórmulas Limpas",
            body: "• **Querer FAZER**: `V(radical ます) + たいです` (`買いたいです` — Quero comprar)\n• **Querer TER**: `[Substantivo] がほしいです` (`カメラがほしいです` — Quero uma câmera)\n• **Pretender / Planejar**: `V(dicionário / ない) + つもりです` (`買うつもりです` — Pretendo comprar; `買わないつもりです` — Pretendo não comprar)",
          },
          {
            title: "Colocando がほしい, 〜たがっている e 〜つもりです em Ação",
            items: [
              {
                en: "Quero sapatos novos na minha próxima folga.",
                literal: "Próxima folga-em novos sapatos (sujeito) desejados são.",
              },
              {
                en: "Pretendo fazer o JLPT N5 no ano que vem.",
                literal: "Ano-que-vem, JLPT-de N5 fazer-intenção é.",
              },
              {
                en: "Mochi está dando sinais de que quer brincar lá fora.",
                literal: "Mochi quanto-a, fora-em brincar-querer-parece.",
              },
            ],
          },
        ],
      },
      "sunroad-window-shopping": {
        heading: "Olhando Vitrines e Planejando o Fim de Semana na Sunroad",
        blocks: [
          {
            paragraphs: [
              "Caminhe pela Rua Comercial Sunroad com Leo e Mika enquanto uma olhada rápida na vitrine de uma loja de câmeras se transforma em um plano completo de viagem de outono — com `がほしい`, `たい`, `たがっている` e `つもりです`.",
              "Preste atenção especial a uma nuance sutil no diálogo: Leo diz `今月は買わないつもりです` ('Pretendo não comprar este mês'), o que expressa uma decisão firme de *não* fazer algo. Compare isso com `買うつもりはありません` ('Não tenho a menor intenção de comprar'), que é ainda mais forte e fecha a porta de vez! Enquanto isso, quando Mika brinca com Leo dizendo `本当に欲しそうな顔してるよ` ('Você está mesmo com cara de quem quer!'), ela usa `欲しそう` — o adjetivo 'com cara de quem quer' — que é outro jeito supernatural de o japonês falar dos desejos de outra pessoa sem fingir que lê mentes.",
              "E lembre-se: como `〜たい` e `ほしい` são ambos adjetivos い completos, você pode até colocá-los diretamente antes de substantivos! `食べたいもの` significa 'algo que quero comer', `行きたい場所` significa 'um lugar aonde quero ir' e `ほしいもの` significa 'coisas que quero'. Você vai ouvir `何か食べたいものある？` ('Tem alguma coisa que você quer comer?') em quase todo passeio de fim de semana no Japão!",
            ],
          },
          {
            title: "A Câmera Analógica Prateada",
            location: "Rua Comercial Sunroad · Vitrine da Loja de Câmeras Antigas",
            lines: [
              {
                speaker: "Leo",
                en: "Uau, Mika, olha! Aquela câmera analógica antiga é superestilosa! Nossa, eu quero uma câmera nova.",
              },
              {
                speaker: "Mika",
                en: "Ahaha, está escrito na sua cara que você quer! Você está pensando em comprar?",
              },
              {
                speaker: "Leo",
                en: "Hmm, agora está um pouco cara, então pretendo não comprar este mês. Mas quero comprar com o bônus do mês que vem!",
              },
              {
                speaker: "Mika",
                en: "Belo plano! Ah, falando nisso, o Kenji-san também estava dando sinais de que quer ir a Quioto no outono.",
              },
            ],
            punchline:
              "Leo imediatamente começou a enquadrar mentalmente cinquenta fotos de templos no outono — antes mesmo de ter a câmera.",
          },
          {
            title: "Fechando o Plano do Fim de Semana",
            location: "Kissaten Kohaku · Tomando Matcha Gelado",
            lines: [
              {
                speaker: "Kenji-san",
                en: "Para o próximo feriado prolongado, você pretende ir a algum lugar, Leo?",
              },
              {
                speaker: "Leo",
                en: "Sim! Pretendo ir a Kamakura e ver o mar e o Grande Buda.",
              },
              {
                speaker: "Kenji-san",
                en: "Que ótimo. Se tiver tempo, vale dar uma passada em um kissaten antigo por lá também.",
              },
            ],
            punchline:
              "É claro que a recomendação de viagem nº 1 do Kenji-san em Kamakura era outro kissaten.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "querer fazer ~",
        note: "V(radical ます) + たい; conjuga como um adjetivo い",
      },
      {
        meaning: "querer [uma coisa]",
        note: "Adjetivo い; marca o substantivo desejado com が",
      },
      {
        meaning: "dar sinais de querer ~ (3ª pessoa)",
        note: "Muito usado como 〜たがっている para outras pessoas",
      },
      {
        meaning: "pretender ~, planejar ~",
        note: "Anexa-se à forma de dicionário simples ou à forma ない",
      },
      {
        meaning: "feriados consecutivos, feriado prolongado",
        note: "Época clássica de viagens no Japão",
      },
      {
        meaning: "plano, planejamento",
        note: "いい計画ですね = É um ótimo plano",
      },
      {
        meaning: "estátua do Grande Buda",
        note: "Marco famoso em Kamakura e Nara",
      },
      {
        meaning: "mar, oceano, praia",
        note: "海を見に行く = ir ver o mar",
      },
      {
        meaning: "bônus (salarial)",
        note: "No Japão, costuma ser pago duas vezes por ano (verão e inverno)",
      },
      {
        meaning: "dar uma passada, passar em",
        note: "Verbo godan em る → 寄って",
      },
    ],
    miniChecks: {
      "l31-check-tai-neg": {
        prompt: "Como se diz 'Não quero trabalhar amanhã' usando 働く (はたらく)?",
        choices: [
          "明日は働くたくないです。",
          "明日は働きたくないです。",
          "明日は働かないたいです。",
          "明日は働きたいじゃないです。",
        ],
        explanation:
          "Anexe たい ao radical ます (働き + たい) e conjugue como um adjetivo い: 働きたくないです.",
      },
      "l31-check-hoshii": {
        prompt: "Qual frase diz corretamente 'Quero uma bicicleta nova'?",
        choices: [
          "新しい自転車をたいです。",
          "新しい自転車がほしいです。",
          "新しい自転車にほしいです。",
          "新しい自転車がほしたいです。",
        ],
        explanation:
          "Querer um substantivo/objeto usa [Substantivo] がほしいです: 新しい自転車がほしいです.",
      },
      "l31-check-tsumori-neg": {
        prompt: "Como se diz 'Pretendo NÃO comer doces esta semana' (甘いものを食べる)?",
        choices: [
          "今週は甘いものを食べないつもりです。",
          "今週は甘いものを食べませんつもりです。",
          "今週は甘いものを食べてないつもりです。",
          "今週は甘いものを食べたくないつもりです。",
        ],
        explanation:
          "Use a forma negativa simples ない diretamente antes de つもりです: 食べないつもりです.",
      },
      "l31-check-third-person": {
        prompt: "Você percebe Mochi arranhando a porta porque quer sair. Qual forma descreve melhor o desejo visível de uma terceira pessoa ou animal?",
        choices: [
          "もちは外に出たいです。",
          "もちは外に出たがっています。",
          "もちは外に出るほしいです。",
          "もちは外に出つもりです。",
        ],
        explanation:
          "Para o desejo visível de terceiros, o japonês usa 〜たがっています (de 〜たがる) em vez de 〜たいです puro.",
      },
    },
    takeaway:
      "Use V(radical ます) + たいです (conjugando como adjetivo い) para ações que você quer fazer, [Substantivo] がほしいです para coisas que você quer ter, 〜たがっています para o desejo visível de outra pessoa e V(dicionário / ない) + つもりです quando um desejo se transforma em um plano concreto.",
    practiceTools: [
      {
        action: "Pratique radicais ます e negativos de adjetivos い",
        reason: "Lembrar o radical rapidamente deixa たい / たくない / たかった automáticos.",
      },
      {
        action: "Treine vocabulário N5 de viagens e compras",
        reason: "Amplie seu repertório de lugares e itens para falar sobre seus objetivos e planos.",
      },
    ],
  },

  "going-out-purpose-nagara": {
    status: "draft",
    hook: {
      setting: "16h10 · Atravessando o Parque Inokashira a pé rumo a um cinema independente do bairro, com chá gelado na mão",
      text: "Leo está cruzando a cidade *para ver um filme*, tomando chá gelado *enquanto caminha* e cortando caminho *pelo parque* antes de descer do ônibus. Repare nesses três padrões de movimento supercompactos reunidos em um único passeio casual de tarde! Hoje dominamos os três: indicar o **propósito de ir/vir** com **`V(radical ます) + に行く`**, fazer duas ações ao mesmo tempo com **`V(radical ます) + ながら`** e destravar a sorrateira **partícula de movimento `を`**, que permite caminhar *pelo* parque, atravessar *uma ponte* e descer *de* um trem.",
    },
    sections: {
      "purpose-ni-iku": {
        heading: "Ir a Algum Lugar para Fazer Algo: V(radical ます) + に行く / 来る / 帰る",
        blocks: [
          {
            paragraphs: [
              "Em português, você diz 'Vou a Shibuya *para comprar sapatos*' ou 'Vim ao Japão *para estudar japonês*'. O japonês condensa todo esse propósito 'para [fazer X]' em uma fórmula afiadíssima: pegue o **radical `ます`** do verbo de propósito, adicione **`に`** e finalize com um verbo de movimento (**`行く`** ir, **`来る`** vir ou **`帰る`** voltar para casa)!",
              "Veja como fica limpo:\n• `映画を見ます` → **`映画を見に行きます`** ('Vou [sair] para ver um filme')\n• `靴を買います` → **`渋谷へ靴を買いに行きます`** ('Vou a Shibuya para comprar sapatos')\n• `日本語を勉強します` → **`日本へ日本語を勉強しに来ました`** ('Vim ao Japão para estudar japonês')\n• `財布を取りに帰ります` → ('Vou voltar para casa para pegar minha carteira')",
              "Atalho bônus para **verbos `する`** (como `買い物する` fazer compras, `散歩する` passear, `勉強する` estudar): você pode até eliminar o `し` e colocar `に` diretamente depois do substantivo! Tanto **`買い物しに行きます`** quanto **`買い物に行きます`** ('Vou fazer compras') são 100% naturais — na verdade, `買い物に行きます` e `食事に行きます` ('sair para comer') são o que você mais vai ouvir nas ruas!",
            ],
          },
          {
            title: "Movimento com Propósito (〜に行く / 来る / 帰る)",
            items: [
              {
                en: "Neste fim de semana vou a Shinjuku ver um filme.",
                literal: "Fim-de-semana, Shinjuku-para filme ver-para vou.",
                note: "O destino pode levar へ ou に; o propósito sempre leva に!",
              },
              {
                en: "Vamos sair para almoçar?",
                literal: "Almoço comer-para ir-não-quer?",
                note: "Combine 〜に行く com o convite educado 〜ませんか da Lição 14!",
              },
              {
                en: "Um amigo veio lá em casa para passar o tempo.",
                literal: "Amigo (sujeito) casa-para passear-para veio.",
                note: "遊びに来る ('vir visitar / passar o tempo') é um clássico do japonês cotidiano!",
              },
              {
                en: "Voltei para casa para buscar o guarda-chuva que esqueci.",
                literal: "Esquecido guarda-chuva pegar-para voltei-para-casa.",
              },
            ],
          },
        ],
      },
      "simultaneous-nagara": {
        heading: "Fazendo Duas Ações ao Mesmo Tempo: V(radical ます) + ながら",
        blocks: [
          {
            paragraphs: [
              "Tomar café enquanto lê, ouvir podcasts enquanto caminha, conversar enquanto come lámen — o japonês expressa **uma mesma pessoa fazendo duas ações simultaneamente** com **`[V1 radical ます] + ながら、[V2]`**!",
              "Há apenas **uma regra de ouro** para lembrar com **`ながら`**, e ela é superlógica:\n1. **As duas ações precisam ser feitas pela MESMA pessoa** (nunca use `ながら` para 'enquanto *você* cozinha, *eu* limpo' — isso usa `間に` mais adiante no N4!).\n2. **A ação PRINCIPAL vem sempre por ÚLTIMO (`V2`)**, enquanto a ação secundária/de fundo leva **`ながら` (`V1`)**!",
              "Teste essa ordem com um sorriso: **`音楽を聞きながら勉強します`** significa 'Estudo enquanto ouço música' (estudar é a tarefa principal; a música é a trilha sonora de fundo). Inverta para `勉強しながら音楽を聞きます` e, de repente, parece que sua missão principal é ouvir música enquanto faz álgebra casualmente em segundo plano! Mantenha a ação de fundo em `ながら` e a ação principal no final, e sua frase acerta o alvo toda vez.",
            ],
          },
          {
            title: "Deixe a Ação Principal no Final — e Use o Radical ます Antes de ながら!",
            wrong: {
              literal: "A forma de dicionário 歩く não pode ficar antes de ながら.",
            },
            right: {
              en: "Você não deve olhar para o celular enquanto caminha.",
            },
            explanation:
              "ながら sempre se anexa ao radical ます do verbo (歩き + ながら → 歩きながら, 食べ + ながら → 食べながら, 聞き + ながら → 聞きながら).",
          },
          {
            title: "Multitarefa Natural com 〜ながら",
            items: [
              {
                en: "Todas as manhãs leio as notícias enquanto tomo café.",
                literal: "Toda-manhã, café beber-enquanto notícias leio.",
              },
              {
                en: "Corro pelo parque enquanto ouço música.",
                literal: "Música ouvir-enquanto parque-pelo corro.",
              },
              {
                en: "Jantei enquanto assistia à TV.",
                literal: "TV assistir-enquanto jantar comi.",
              },
              {
                en: "Estou estudando japonês enquanto trabalho.",
                literal: "Trabalhar-enquanto japonês estou-estudando.",
                note: "ながら funciona até para rotinas paralelas de longo prazo!",
              },
            ],
          },
        ],
      },
      "movement-wo": {
        heading: "O Segundo Papel Secreto de を: Atravessar e Sair de Lugares",
        blocks: [
          {
            paragraphs: [
              "Espera um segundo — você reparou em `公園を走ります` ('correr *pelo* parque') no exemplo acima? Por que diabos **`公園` (parque)** levou **`を`** em vez de `で`?!",
              "Bem-vindo ao discreto e superimportante segundo papel de **`を`**! Além de marcar objetos diretos (`パンを食べる`), **`を`** também marca **o caminho que você percorre/atravessa** OU **o lugar/veículo de onde você sai** com verbos de movimento!\n• **Percorrer / atravessar / seguir por**: `公園を歩く` (caminhar pelo parque), `道をまっすぐ行く` (seguir reto pela rua), `橋を渡る` (atravessar uma ponte), `角を右に曲がる` (virar à direita na esquina), `空を飛ぶ` (voar pelo céu).\n• **Sair / deixar / descer**: `家を出る` (sair de casa), `電車を降りる` (descer do trem), `大学を卒業する` (formar-se na universidade).",
              "Pense em `を` aqui como se estivesse pintando um rastro luminoso pelo espaço que você atravessa (`公園を歩く` = traçar um caminho *pelo* parque, enquanto `公園で遊ぶ` = brincar *no* parque). E fique de olho no par clássico do transporte público: **subir/entrar no trem usa `に`** (`電車に乗る`), enquanto **descer do trem usa `を`** (`電車を降りる`)! Memorizar esse único par (`乗る` = `に`, `降りる` = `を`) garante pontos na hora tanto nos deslocamentos em Tóquio quanto no JLPT N5.",
            ],
          },
          {
            title: "O Par do Passageiro: 電車に乗る (に) vs. 電車を降りる (を)",
            body: "• **Entrar / Embarcar (para dentro de um alvo)** → **`に`**: `電車に乗る` (pegar/subir no trem), `部屋に入る` (entrar no quarto)\n• **Sair / Desembarcar (para fora de um espaço)** → **`を`**: `電車を降りる` (descer do trem), `部屋を出る` (sair do quarto)\n• **Percorrer / atravessar um caminho** → **`を`**: `公園を散歩する` (passear pelo parque), `橋を渡る` (atravessar a ponte)",
          },
          {
            title: "A Partícula de Movimento を nas Ruas e Trens de Tóquio",
            items: [
              {
                en: "Saio de casa às 8h todas as manhãs.",
                literal: "Toda-manhã 8-horas-às casa (saída) saio.",
              },
              {
                en: "Vou descer do trem na próxima estação.",
                literal: "Próxima estação-na trem (saída) desço.",
              },
              {
                en: "Por favor, vire à direita naquela esquina.",
                literal: "Aquela esquina (caminho) direita-para vire-por-favor.",
              },
            ],
          },
        ],
      },
      "movie-afternoon-scene": {
        heading: "Atravessando o Parque Inokashira até o Cinema Independente",
        blocks: [
          {
            paragraphs: [
              "Acompanhe Leo e Mika em sua caminhada ensolarada de sábado até o querido cinema independente de Kichijōji — combinando `〜に行く`, `〜ながら` e o `を` de movimento sem perder o ritmo.",
              "Repare em um detalhe bacana extra em **`V(radical ます) + に行く`**: quando você menciona *tanto* o destino quanto o propósito na mesma frase, falantes de japonês adoram usar **`へ`** para o destino para não repetir **`に`** duas vezes coladas (`新宿へ映画を見に行きます` soa muito mais elegante que `新宿に映画を見に行きます`, embora ambas sejam gramaticais!). E se você já sabe para onde vai, pode omitir o destino por completo e dizer apenas **`お昼を食べに行こう！`** ('Vamos sair para almoçar!').",
              "Da mesma forma, com **`ながら`**, lembre-se de que você também pode usá-lo em pedidos educados e avisos — como o famoso cartaz das estações de trem **`歩きながらスマホを見ないでください`** ('Por favor, não olhe para o celular enquanto caminha'). E lembre-se de que **`ながら`** dá conta até de períodos mais longos da vida, como `大学で勉強しながら、喫茶店でアルバイトをしています` ('Enquanto estudo na universidade, trabalho meio período em uma cafeteria!'). Juntos, `〜に行く`, `〜ながら` e o `を` de movimento cobrem praticamente todo recado da tarde, trajeto diário e passeio de fim de semana que você vai narrar em japonês.",
            ],
          },
          {
            title: "Passeando pelo Parque até o Cinema",
            location: "Parque Inokashira · Trilha à Beira do Lago",
            lines: [
              {
                speaker: "Mika",
                en: "O tempo está tão bom hoje, vamos até o cinema caminhando pelo parque!",
              },
              {
                speaker: "Leo",
                en: "Boa ideia! Ah, a gente atravessa aquela ponte e vira à esquerda na próxima esquina, né?",
              },
              {
                speaker: "Mika",
                en: "Isso mesmo! Quando o filme acabar, vamos à Sunroad comer alguma coisa doce?",
              },
              {
                speaker: "Leo",
                en: "Com certeza! Vamos assistir ao filme comendo pipoca e depois vamos comer um parfait!",
              },
            ],
            punchline:
              "Leo acabou com a pipoca durante os trailers — ritmo clássico de cinema — e ainda teve espaço de sobra para um parfait de matcha depois.",
          },
          {
            title: "Pegando o Último Trem Local de Volta",
            location: "Linha Chūō · Chegando à Estação Kichijōji",
            lines: [
              {
                speaker: "Leo",
                en: "Ah, a próxima é Kichijōji! Vamos descer do trem aqui.",
              },
              {
                speaker: "Mika",
                en: "Sim! Amanhã é domingo, então vamos de novo ao Kohaku à tarde para tomar café, combinado?",
              },
              {
                speaker: "Leo",
                en: "Combinado! Hoje à noite vou revisar as anotações de japonês de hoje enquanto ouço música.",
              },
            ],
            punchline:
              "Os dois desceram certinho em Kichijōji — sem perder nenhuma parada e com três padrões novos de movimento bem fixados.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "ir / vir / voltar para fazer ~",
        note: "V(radical ます) + に行く; verbos する podem usar [Substantivo] に行く",
      },
      {
        meaning: "enquanto faz ~ (mesmo sujeito)",
        note: "V(radical ます) + ながら; a ação principal vem por último",
      },
      {
        meaning: "ir / vir visitar, passar o tempo",
        note: "Expressão supercalorosa do dia a dia no Japão",
      },
      {
        meaning: "atravessar uma ponte",
        note: "Atravessar um percurso usa を",
      },
      {
        meaning: "virar uma esquina",
        note: "次の角を右に曲がる = virar à direita na próxima esquina",
      },
      {
        meaning: "sair de casa",
        note: "O ponto de partida leva を",
      },
      {
        meaning: "descer do trem",
        note: "Compare com 電車に乗る (leva に!)",
      },
      {
        meaning: "cinema",
        note: "映画を見に行く = ir ver um filme",
      },
      {
        meaning: "revisar (estudos)",
        note: "Oposto: 予習する (よしゅうする, estudar antes / preparar)",
      },
      {
        meaning: "promessa, compromisso",
        note: "約束する = prometer",
      },
    ],
    miniChecks: {
      "l32-check-ni-iku": {
        prompt: "Como se diz 'Vou à biblioteca para pegar um livro emprestado' (本を借りる — Ichidan)?",
        choices: [
          "図書館へ本を借りるに行きます。",
          "図書館へ本を借りに来ます。",
          "図書館へ本を借りに行きます。",
          "図書館へ本を借りてに行きます。",
        ],
        explanation:
          "Use o radical ます do verbo de propósito + に行く: 借ります → 借りに行きます.",
      },
      "l32-check-nagara-main": {
        prompt: "Qual frase significa 'Estudo japonês enquanto ouço música' (estudar é a ação principal)?",
        choices: [
          "音楽を聞きながら日本語を勉強します。",
          "日本語を勉強しながら音楽を聞きます。",
          "音楽を聞くながら日本語を勉強します。",
          "音楽を聞いてながら日本語を勉強します。",
        ],
        explanation:
          "Coloque a ação de fundo em radical ます + ながら (聞きながら) e a ação principal no final (勉強します).",
      },
      "l32-check-oriru": {
        prompt: "Escolha as partículas corretas: 新宿で電車 ___ 乗って、吉祥寺で電車 ___ 降りました。",
        choices: ["を / に", "に / を", "で / を", "に / に"],
        explanation:
          "Subir no trem leva に (電車に乗る), enquanto descer do trem leva を (電車を降りる).",
      },
      "l32-check-park-wo": {
        prompt: "Qual frase diz corretamente 'Caminho pelo parque todas as manhãs'?",
        choices: [
          "毎朝、公園を歩きます。",
          "毎朝、公園に歩きます。",
          "毎朝、公園へ歩きます。",
          "毎朝、公園と歩きます。",
        ],
        explanation:
          "Caminhar por ou ao longo de um espaço (parque, rua, ponte) usa a partícula de movimento を: 公園を歩きます.",
      },
    },
    takeaway:
      "Encaixe に + 行く/来る/帰る no radical ます de um verbo para indicar o propósito de uma saída (映画を見に行く, 買い物に行く), encaixe ながら em um radical ます para ações simultâneas com a ação principal sempre no final (音楽を聞きながら勉強する) e use o を de movimento para caminhos que você atravessa (公園を歩く, 橋を渡る, 角を曲がる) e lugares ou veículos dos quais você sai (家を出る, 電車を降りる) — três padrões compactos do dia a dia que fazem suas narrativas em japonês fluírem como as de um morador local.",
    practiceTools: [
      {
        action: "Inspecione に行く, ながら e o を de movimento",
        reason: "Veja como a partícula de movimento を se diferencia do を de objeto direto em frases reais.",
      },
      {
        action: "Treine radicais ます de verbos",
        reason: "Tanto 〜に行く quanto 〜ながら dependem de lembrar o radical ます na hora.",
      },
    ],
  },

  "comparing-everything-kichijoji": {
    status: "draft",
    hook: {
      setting: "12h40 · Mesa de canto no Kissaten Kohaku, onde um debate amigável sobre o almoço virou uma audiência da Suprema Corte de Kichijōji",
      text: "Tudo começou com uma pergunta inocente de Leo: 'Vamos comer soba ou udon no almoço?' Dez minutos depois, Mika e Kenji-san estão debatendo apaixonadamente se soba é mais gostoso que udon, se o Parque Inokashira é mais bonito na primavera ou no outono e qual casa de lámen de toda a zona oeste de Tóquio merece a coroa de nº 1. Veja a melhor notícia sobre comparações em japonês: você **nunca** precisa alterar o final dos adjetivos nem decorar formas irregulares! Em vez disso, o japonês mantém todo adjetivo intacto e deixa quatro palavrinhas limpas — **`より`**, **`ほうが`**, **`どちら`** e **`一番`** — fazerem todo o ranking por você.",
    },
    sections: {
      "comparing-two-yori-houga": {
        heading: "Comparando Duas Coisas: A は B より e B より A のほうが",
        blocks: [
          {
            paragraphs: [
              "Para dizer 'A é mais [adjetivo] do que B' em japonês, você tem duas estruturas superlimpas e intercambiáveis. Primeiro, conheça a partícula de destaque **`より`** ('do que' — literalmente 'a partir do ponto de partida de B'):\n• **Estrutura 1 (`[Vencedor] は [Segundo lugar] より [Adjetivo] です`)**: **`新幹線はバスより速いです`** ('O Shinkansen é mais rápido que o ônibus'); **`今日は昨日より暖かいです`** ('Hoje está mais quente que ontem'). Repare como `速い` ('rápido') continua totalmente inalterado — `より` faz 100% do trabalho de 'mais ... do que'!",
              "• **Estrutura 2 (`[Segundo lugar] より [Vencedor] のほうが [Adjetivo] です`)**: Literalmente 'Em comparação com B, o lado de A é [adjetivo]'. **`バスより新幹線のほうが速いです`** ('Em comparação com o ônibus, o Shinkansen é mais rápido'). Você vai ouvir **`〜のほうが`** o tempo todo em conversas reais porque **`ほう` (方 — 'lado / direção')** aponta naturalmente para o lado vencedor em uma comparação entre dois!",
              "Espera — e se o segundo lugar já estiver óbvio na conversa? Então você pode cortar `B より` por completo e dizer apenas **`こっちのほうが安いよ！`** ('Este aqui é mais barato!') ou **`秋のほうが好きです`** ('Gosto mais do outono!'). Sempre que comparar duas opções em japonês, `〜のほうが` é sua escolha imediata e natural.",
              "E se você quiser dizer que A **NÃO é tão [adjetivo] quanto B**? Troque `より` por **`ほど`** ('na medida de') combinado com um adjetivo **negativo**: **`バスは新幹線ほど速くないです`** ('O ônibus não é tão rápido quanto o Shinkansen'). Só de reconhecer `〜ほど〜ない` no N5 sua compreensão auditiva já dá um salto enorme!",
            ],
          },
          {
            title: "Comparações Diretas com より e のほうが",
            items: [
              {
                en: "Tóquio é maior que a minha cidade natal.",
                literal: "Tóquio quanto-a, minha cidade-do-que grande é.",
                note: "O adjetivo 大きい nunca muda — より cria o sentido de 'mais ... do que'.",
              },
              {
                en: "Gosto mais do inverno do que do verão.",
                literal: "Verão-do-que inverno-lado (sujeito) gostável é.",
              },
              {
                en: "Bicicletas são mais práticas que trens (por aqui).",
                literal: "Trem-do-que bicicleta-lado (sujeito) prático é.",
              },
              {
                en: "Este inverno não está tão frio quanto o do ano passado.",
                literal: "Deste-ano inverno quanto-a, ano-passado-medida frio-não é.",
                note: "ほど + negativo = 'não tão [adj] quanto ~'.",
              },
            ],
          },
        ],
      },
      "asking-two-way-dochira": {
        heading: "Perguntando Entre Duas Opções: A と B と どちらが〜ですか",
        blocks: [
          {
            paragraphs: [
              "Lembra de `どちら` ('qual dos dois?') da Lição 15? Agora coloque-o no comando das perguntas de comparação! A fórmula educada clássica é **`A と B と どちらが [Adjetivo] ですか`** (note que o segundo `と` muitas vezes desaparece na fala fluida: **`A と B、どちらが〜ですか`**; na fala informal usa-se **`どっち`**!).",
              "Veja o par ritmado de pergunta e resposta:\n• **Pergunta**: **`そばとうどん、どちらが好きですか`** ('Entre soba e udon, de qual você gosta mais?')\n• **Escolher um**: **`そばのほうが好きです`** ('Gosto mais de soba.')\n• **Amar os dois igualmente!**: **`どちらも好きです`** ('Gosto dos dois!') — lembre-se de `どちらも` da Lição 17!",
              "Espera: e se você estiver comparando **duas ações (verbos)** em vez de dois substantivos — como 'Ir a pé é mais rápido ou pegar o ônibus é mais rápido?' Lembra do nominalizador **`の`** da Lição 30? Basta encaixar **`ほう`** diretamente no verbo na forma de dicionário simples — sem precisar de `の` extra! **`歩くほうが速いです`** ('Ir a pé é mais rápido'), **`家で食べるほうが安いです`** ('Comer em casa é mais barato'). Veja como é limpo: substantivos levam **`のほう`** (`そばのほう`), enquanto verbos simples levam **`ほう`** puro (`歩くほう`)!",
            ],
          },
          {
            title: "Não Diga どれ ao Comparar Apenas DUAS Coisas!",
            wrong: {
              literal: "どれ é reservado para 3 ou mais opções, não para uma comparação entre 2.",
            },
            right: {
              en: "Entre café e chá preto, de qual você gosta mais?",
            },
            explanation:
              "Use どちら (informal: どっち) para 2 opções e guarde どれ / どこ / いつ / だれ + 一番 para grupos de 3 ou mais.",
          },
        ],
      },
      "crowning-champions-ichiban": {
        heading: "Coroando o Campeão nº 1: 一番 e [Grupo] の中で一番",
        blocks: [
          {
            paragraphs: [
              "Quando você tem **três ou mais** candidatos — quatro estações, dez pratos, cinquenta bairros de Tóquio — é hora de entregar a medalha de ouro com **`一番 (いちばん)`** (literalmente 'Número Um' = 'o mais / o melhor')!",
              "A estrutura superlativa completa é **`[Categoria] の中で [Vencedor] が一番 [Adjetivo] です`** ('Entre [Categoria], [Vencedor] é o mais [Adjetivo]'):\n• `日本の食べ物の中で、ラーメンが一番好きです` ('Entre as comidas japonesas, lámen é a que eu mais gosto.')\n• `一年の中で、秋が一番涼しくて過ごしやすいです` ('No ano inteiro, o outono é o mais fresco e agradável.')\n• `クラスの中で、レオさんが一番背が高いです` ('Na turma, Leo é o mais alto.')",
              "E como fazer uma pergunta superlativa ('Qual/Onde/Quando/Quem é o nº 1 em [Categoria]?')? Basta colocar o pronome interrogativo correspondente (**`何`**, **`どこ`**, **`いつ`**, **`だれ`** ou **`どれ`**) bem no espaço de `[Vencedor]` com **`が`**: **`日本の中で、どこが一番好きですか`** ('No Japão inteiro, de onde você gosta mais?'), **`季節の中で、いつが一番好きですか`** ('Entre as estações, qual época você prefere?').",
            ],
          },
          {
            title: "Superlativos com 一番 e [Grupo] の中で",
            items: [
              {
                en: "Entre as comidas japonesas, de qual você gosta mais?",
                literal: "Japão-de comidas-de dentro-entre, o-quê (sujeito) nº1 gostável é-?",
              },
              {
                en: "Em toda Kichijōji, esta cafeteria é a mais relaxante.",
                literal: "Kichijōji-de dentro-entre, esta cafeteria (sujeito) nº1 acalma.",
              },
              {
                en: "Entre os esportes, o futebol é o mais emocionante.",
                literal: "Esportes-de dentro-entre, futebol (sujeito) nº1 interessante é.",
              },
              {
                en: "Na minha família, minha mãe é quem cozinha melhor.",
                literal: "Família-de dentro-entre, mãe (sujeito) nº1 culinária habilidosa é.",
              },
            ],
          },
          {
            title: "Cola de Comparações (2 Coisas vs. 3+ Coisas)",
            body: "• **2 coisas (afirmação)**: `A は B より〜` / `B より A のほうが〜`\n• **2 coisas (pergunta)**: `A と B、どちらが〜ですか`\n• **3+ coisas (afirmação)**: `[Grupo] の中で [A] が一番〜です`\n• **3+ coisas (pergunta)**: `[Grupo] の中で [何/どこ/だれ/いつ/どれ] が一番〜ですか`",
          },
        ],
      },
      "kichijoji-lunch-debate": {
        heading: "O Grande Debate de Soba vs. Udon em Kichijōji",
        blocks: [
          {
            paragraphs: [
              "De volta à mesa de canto do Kissaten Kohaku, Leo, Mika e Kenji-san colocam cada ferramenta de comparação para trabalhar — decidindo sobre macarrões, estações do ano e o melhor banco do Parque Inokashira.",
              "Repare em mais uma joia do cotidiano que aparece em comparações naturais em japonês: quando você quer dizer que duas coisas são **mais ou menos iguais** ('tão gostoso quanto / igualmente bom'), pode simplesmente dizer **`同じぐらいおいしいです`** ('São quase igualmente deliciosos!') ou **`どちらも同じぐらい好きです`** ('Gosto dos dois quase na mesma medida!'). E sempre que quiser suavizar uma afirmação ousada de nº 1 para que não pareça uma sentença judicial, falantes de japonês adoram acrescentar **`かな`** ('eu acho / provavelmente') no final — exatamente como Kenji-san diz `やっぱりラーメンかな` ('Acho que lámen, no fim das contas!'). Combinar `より`, `のほうが`, `どちら` e `一番` com esse tom caloroso de conversa transforma rankings secos de livro didático em bate-papo leve de cafeteria em Tóquio.",
            ],
          },
          {
            title: "Sessão Aberta: Soba vs. Udon",
            location: "Kissaten Kohaku · Debate da Hora do Almoço",
            lines: [
              {
                speaker: "Leo",
                en: "Mika, entre soba e udon, de qual você gosta mais?",
              },
              {
                speaker: "Mika",
                en: "Hmm, no verão eu prefiro soba gelado, mas em dias frios udon quentinho é mais gostoso, né!",
              },
              {
                speaker: "Kenji-san",
                en: "Eu gosto dos dois. Mas, entre os macarrões japoneses, o que eu mais gosto acho que é lámen mesmo.",
              },
              {
                speaker: "Leo",
                en: "Concordo! Então, entre as casas de lámen de Kichijōji, qual o senhor mais recomenda?",
              },
            ],
            punchline:
              "Kenji-san sussurrou o nome de um balcão de seis lugares escondido no Harmonica Yokocho — e fez os dois jurarem não contar para os turistas.",
          },
          {
            title: "Ranqueando as Quatro Estações do Parque Inokashira",
            location: "Caminhada Rumo ao Harmonica Yokocho · Brisa Fresca",
            lines: [
              {
                speaker: "Mika",
                en: "Leo, entre as estações do Japão, de qual época você gosta mais?",
              },
              {
                speaker: "Leo",
                en: "A primavera também é linda, mas acho que gosto mais do outono do que da primavera. Não é tão quente quanto o verão e as folhas de outono são maravilhosas!",
              },
              {
                speaker: "Mika",
                en: "Entendo totalmente! Além disso, o outono é a estação com mais comidas deliciosas.",
              },
            ],
            punchline:
              "Cinco minutos depois, eles estavam saboreando tigelas fumegantes de lámen shoyu — coroado por unanimidade o nº 1 de Kichijōji.",
          },
        ],
      },
    },
    vocabulary: [
      {
        meaning: "do que ~",
        note: "A は B より〜 = A é mais ~ do que B",
      },
      {
        meaning: "o lado de ~ (é mais...)",
        note: "Substantivos levam のほうが; verbos simples levam ほうが puro (歩くほうが)",
      },
      {
        meaning: "não tão ~ quanto ...",
        note: "夏ほど暑くない = não tão quente quanto o verão",
      },
      {
        meaning: "qual dos dois (educado / informal)",
        note: "Usado especificamente para comparações entre 2 opções",
      },
      {
        meaning: "ambos (com afirmativo); nenhum dos dois (com negativo)",
        note: "Ótima resposta quando você adora as duas opções!",
      },
      {
        meaning: "número um, o mais, o melhor",
        note: "Cria superlativos sem alterar o adjetivo",
      },
      {
        meaning: "entre ~, dentro de [grupo]",
        note: "季節の中で = entre as estações",
      },
      {
        meaning: "estação (do ano)",
        note: "春 (primavera), 夏 (verão), 秋 (outono), 冬 (inverno)",
      },
      {
        meaning: "folhagem de outono, folhas avermelhadas",
        note: "Famosa tradição de passeios de outono no Japão",
      },
      {
        meaning: "sentir-se calmo, relaxante, tranquilo",
        note: "この店は落ち着きます = Esta loja é relaxante",
      },
    ],
    miniChecks: {
      "l33-check-yori": {
        prompt: "Qual frase diz corretamente 'O trem é mais rápido que o ônibus'?",
        choices: [
          "バスより電車のほうが速いです。",
          "電車よりバスのほうが速いです。",
          "電車はバスほど速いです。",
          "バスは電車より速いです。",
        ],
        explanation:
          "O vencedor leva のほうが (電車のほうが), e aquilo que ele supera leva より (バスより).",
      },
      "l33-check-superlative": {
        prompt: "Preencha as lacunas: 日本の食べ物 ___、すし ___ 一番好きです。",
        choices: [
          "の中に / を",
          "の中で / が",
          "より / のほうが",
          "の間で / は",
        ],
        explanation:
          "Superlativos usam [Categoria] の中で + [Vencedor] が + 一番〜です.",
      },
      "l33-check-verb-hou": {
        prompt: "Como se diz 'Caminhar é mais saudável do que pegar ônibus' usando 歩く (verbo simples)?",
        choices: [
          "バスに乗るより、歩くのほうが健康にいいです。",
          "バスに乗るより、歩くほうが健康にいいです。",
          "バスに乗るより、歩きほうが健康にいいです。",
          "バスに乗るより、歩いてほうが健康にいいです。",
        ],
        explanation:
          "Substantivos levam のほうが (そばのほうが), enquanto verbos simples se ligam diretamente a ほうが (歩くほうが).",
      },
      "l33-check-hodo": {
        prompt: "O que significa 今日は昨日ほど寒くないです?",
        choices: [
          "Hoje está mais frio que ontem.",
          "Hoje está tão frio quanto ontem.",
          "Hoje não está tão frio quanto ontem.",
          "Hoje é o dia mais frio do ano.",
        ],
        explanation:
          "A は B ほど [adjetivo negativo] significa 'A não é tão [adj] quanto B'.",
      },
    },
    takeaway:
      "Os adjetivos em japonês nunca precisam mudar de terminação para comparar! Compare dois itens de forma limpa com A は B より〜 / B より A のほうが〜 (perguntando entre duas opções com どちらが e dizendo 'ambos' com どちらも), suavize comparações desiguais com 〜ほど〜ない ('não tão ~ quanto') e coroe o campeão nº 1 entre três ou mais com [Grupo] の中で [Vencedor] が一番〜です — pronto para qualquer debate de comida ou viagem em Tóquio.",
    practiceTools: [
      {
        action: "Analise frases de comparação em detalhes",
        reason: "Veja como より, のほうが e の中で一番 organizam frases mais longas com clareza.",
      },
      {
        action: "Revise adjetivos e estações do N5",
        reason: "Pratique mais adjetivos para comparar comidas, lugares e clima à vontade.",
      },
    ],
  },
};

export const WRAP_UPS_31_33 = {
  "wants-and-intentions":
    "Adicione たい ao radical ます de um verbo para expressar vontade de fazer algo; たい flexiona como um adjetivo い. Use ほしい para uma coisa desejada, 〜たがっている para o desejo observável de outra pessoa e a forma de dicionário ou ない mais つもりです para uma intenção.",
  "going-out-purpose-nagara":
    "O radical ます de um verbo mais に行く, に来る ou に帰る expressa o propósito de um movimento. Adicione ながら ao radical ます para ações simultâneas, com a ação principal na oração seguinte. を também pode marcar um percurso atravessado ou um lugar de partida, como em 公園を歩く e 電車を降りる.",
  "comparing-everything-kichijoji":
    "Use A は B より〜 ou B より A のほうが〜 para comparar duas coisas. A と B とどちらが〜ですか pergunta qual das duas tem uma qualidade; どちらも significa 'ambos'. Dentro de um grupo, 一番 marca o mais ou o melhor.",
};

export const MEDIA_31_33 = {
  "wants-and-intentions.hero": {
    alt: "Leo inclinado diante da vitrine de uma loja de câmeras na Rua Sunroad, em Kichijōji, enquanto Mika segura um guia de viagem",
    caption: "Querer ter (がほしい), querer fazer (たい) e planejar com antecedência (つもり).",
  },
  "wants-and-intentions.section.want-to-do-tai": {
    alt: "Leo imagina sair para comer lámen enquanto olha para uma tigela fumegante",
    caption: "たい se anexa ao radical de um verbo para expressar o que você quer fazer.",
  },
  "wants-and-intentions.section.want-a-thing-ga-hoshii": {
    alt: "Leo admira uma câmera em uma vitrine enquanto um amigo observa um doce",
    caption: "がほしい expressa querer um objeto; たがる pode descrever o desejo de outra pessoa.",
  },
  "wants-and-intentions.section.plans-and-intentions-tsumori": {
    alt: "Leo transforma um devaneio de fim de semana em um plano concreto com um mapa e uma mochila pronta",
    caption: "つもり descreve uma intenção ou plano de fazer ou não fazer algo.",
  },
  "wants-and-intentions.section.sunroad-window-shopping": {
    alt: "Leo e Mika comparam vitrines e planejam o fim de semana na Rua Sunroad",
    caption: "Olhar vitrines traz desejos e planos para uma conversa do dia a dia.",
  },
  "going-out-purpose-nagara.hero": {
    alt: "Leo tomando chá gelado enquanto caminha e conversa com Mika rumo à fachada de um cinema retrô em Kichijōji",
    caption: "Sair para ver um filme (見に行く) e beber enquanto conversa (飲みながら話す).",
  },
  "going-out-purpose-nagara.section.purpose-ni-iku": {
    alt: "Leo segue em direção a um cinema com um ingresso para assistir a um filme",
    caption: "O radical de um verbo + に行く, 来る ou 帰る indica o propósito do movimento.",
  },
  "going-out-purpose-nagara.section.simultaneous-nagara": {
    alt: "Leo e Mika caminham juntos enquanto conversam e tomam suas bebidas",
    caption: "ながら conecta duas ações simultâneas; o verbo principal vem por último.",
  },
  "going-out-purpose-nagara.section.movement-wo": {
    alt: "Leo caminha por um parque e desce de um trem ao longo do seu trajeto",
    caption: "を pode marcar um caminho percorrido ou um lugar ou veículo deixado para trás.",
  },
  "going-out-purpose-nagara.section.movie-afternoon-scene": {
    alt: "Leo e Mika passeiam pelo Parque Inokashira em direção a um cinema independente",
    caption: "Uma tarde de cinema combina propósito, movimento e ações feitas ao mesmo tempo.",
  },
  "comparing-everything-kichijoji.hero": {
    alt: "Leo apontando para desenhos de soba e udon em um caderno no Kissaten Kohaku enquanto debate com Mika tomando café",
    caption: "Comparando tudo com より, どちら e coroando campeões com 一番.",
  },
  "comparing-everything-kichijoji.section.comparing-two-yori-houga": {
    alt: "Leo e Mika comparam duas tigelas de soba, considerando suas diferenças",
    caption: "より e のほうが comparam duas coisas a partir de perspectivas opostas.",
  },
  "comparing-everything-kichijoji.section.asking-two-way-dochira": {
    alt: "Leo pede para Mika escolher entre dois pratos de almoço no balcão",
    caption: "どちら pergunta qual de duas opções alguém prefere ou considera melhor.",
  },
  "comparing-everything-kichijoji.section.crowning-champions-ichiban": {
    alt: "Um grupo de sobremesas cerca um claro campeão sobre um pequeno pedestal",
    caption: "一番 identifica a principal escolha dentro de um grupo ou categoria.",
  },
  "comparing-everything-kichijoji.section.kichijoji-lunch-debate": {
    alt: "Leo e Mika debatem soba contra udon enquanto Kenji serve o almoço",
    caption: "Compare favoritos locais e pergunte de qual alguém gosta mais.",
  },
};

export const META_31_33 = {
  "wants-and-intentions": {
    levelBadge: "JLPT N5",
    title: "Desejos e Planos de Fim de Semana (たい・がほしい・つもり)",
    subtitle: "Expressando o que você quer fazer (たい), o que quer ter (がほしい) e o que pretende fazer (つもり)",
    summary:
      "Olhar vitrines pela Rua Comercial Sunroad esclarece por que querer uma câmera nova usa がほしい, querer viajar usa たい e firmar um plano de fim de semana usa つもり.",
    focusPoints: [
      "Querer fazer: V(radical ます) + たい (conjuga como um adjetivo い)",
      "Querer algo: [Substantivo] がほしい e 〜たがる na terceira pessoa",
      "Planos e intenções: V(dicionário / ない) + つもりです",
    ],
  },
  "going-out-purpose-nagara": {
    levelBadge: "JLPT N5",
    title: "Sair para Comer, Caminhar Conversando (に行く・ながら)",
    subtitle: "Propósito de movimento (Vます + に行く), ações simultâneas (ながら) e を de movimento",
    summary:
      "Atravessar a cidade para ver um filme enquanto toma chá gelado ensina a Leo três padrões compactos de movimento do N5: ir a algum lugar com um propósito, fazer duas coisas ao mesmo tempo com ながら e caminhar por um parque com を.",
    focusPoints: [
      "Propósito de movimento: V(radical ます) + に行く / 来る / 帰る",
      "Ações simultâneas: V(radical ます) + ながら",
      "Travessia e saída com を (公園を歩く・電車を降りる)",
    ],
  },
  "comparing-everything-kichijoji": {
    levelBadge: "JLPT N5",
    title: "Mais Rápido, Melhor, o Melhor: Comparando Tudo em Kichijōji",
    subtitle: "は〜より, より〜ほうが, どちら, coroando campeões com 一番 e の中で一番",
    summary:
      "Um debate acalorado na cafeteria sobre soba vs. udon e o Parque Inokashira na primavera vs. no outono dá a Leo o kit completo de comparações em japonês — sem nunca precisar alterar a terminação dos adjetivos.",
    focusPoints: [
      "A は B より〜です e B より A のほうが〜です",
      "Perguntando entre duas opções: A と B と どちらが〜ですか",
      "Superlativos: 一番 e [Grupo] の中で [A] が一番〜です",
    ],
  },
};
