import { BibleVerse, Theme, VerseExplanation } from "../types";

export const THEMES: Theme[] = [
  {
    id: "fe",
    name: "Fé",
    description: "Confiar em Deus e em Suas promessas, mesmo quando não podemos ver o caminho à frente.",
    iconName: "Shield",
    color: {
      bg: "bg-amber-50 text-amber-800 border-amber-200/50",
      text: "text-amber-800",
      border: "border-amber-200",
      accent: "bg-amber-600 hover:bg-amber-700 text-white",
      lightBg: "bg-amber-50/75"
    },
    foundation: "Hebreus 11:1 - 'Ora, a fé é a certeza de coisas que se esperam, a convicção de fatos que se não veem.'"
  },
  {
    id: "perdao",
    name: "Perdão",
    description: "Liberar ressentimentos e experimentar a reconciliação e a misericórdia de Deus.",
    iconName: "HeartHandshake",
    color: {
      bg: "bg-slate-50 text-slate-800 border-slate-200/50",
      text: "text-slate-800",
      border: "border-slate-200",
      accent: "bg-slate-700 hover:bg-slate-800 text-white",
      lightBg: "bg-slate-50/75"
    },
    foundation: "Colossenses 3:13 - 'Suportem-se uns aos outros e perdoem-se mutuamente... Assim como o Senhor os perdoou, perdoem também vocês.'"
  },
  {
    id: "amor",
    name: "Amor",
    description: "O maior mandamento: amar a Deus sobre todas as coisas e ao próximo como a si mesmo.",
    iconName: "Heart",
    color: {
      bg: "bg-rose-50 text-rose-800 border-rose-200/50",
      text: "text-rose-800",
      border: "border-rose-200",
      accent: "bg-rose-600 hover:bg-rose-700 text-white",
      lightBg: "bg-rose-50/75"
    },
    foundation: "1 Coríntios 13:13 - 'Agora, pois, permanecem estas três: a fé, a esperança e o amor; mas a maior destas é o amor.'"
  },
  {
    id: "esperanca",
    name: "Esperança",
    description: "A âncora da alma que nos mantém firmes nas promessas e no futuro glorioso em Deus.",
    iconName: "Anchor",
    color: {
      bg: "bg-blue-50 text-blue-800 border-blue-200/50",
      text: "text-blue-800",
      border: "border-blue-200",
      accent: "bg-blue-600 hover:bg-blue-700 text-white",
      lightBg: "bg-blue-50/75"
    },
    foundation: "Romanos 15:13 - 'Que o Deus da esperança os encha de toda alegria e paz, por sua confiança nele...'"
  },
  {
    id: "oracao",
    name: "Oração",
    description: "Comunhão íntima e diálogo sincero com o Pai Celeste a qualquer momento.",
    iconName: "MessageSquare",
    color: {
      bg: "bg-indigo-50 text-indigo-800 border-indigo-200/50",
      text: "text-indigo-800",
      border: "border-indigo-200",
      accent: "bg-indigo-600 hover:bg-indigo-700 text-white",
      lightBg: "bg-indigo-50/75"
    },
    foundation: "Filipenses 4:6 - 'Não andem ansiosos por coisa alguma, mas em tudo apresentem seus pedidos a Deus pela oração e súplica...'"
  },
  {
    id: "graca",
    name: "Graça",
    description: "O favor imerecido de Deus que nos salva, nos restaura e nos capacita a viver.",
    iconName: "Gift",
    color: {
      bg: "bg-violet-50 text-violet-800 border-violet-200/50",
      text: "text-violet-800",
      border: "border-violet-200",
      accent: "bg-violet-600 hover:bg-violet-700 text-white",
      lightBg: "bg-violet-50/75"
    },
    foundation: "Efésios 2:8 - 'Porque pela graça vocês são salvos, mediante a fé; e isto não vem de vocês; é dom de Deus.'"
  },
  {
    id: "paz",
    name: "Paz",
    description: "A tranquilidade interior que excede todo o entendimento humano, guardando nossa mente.",
    iconName: "Compass",
    color: {
      bg: "bg-emerald-50 text-emerald-800 border-emerald-200/50",
      text: "text-emerald-800",
      border: "border-emerald-200",
      accent: "bg-emerald-600 hover:bg-emerald-700 text-white",
      lightBg: "bg-emerald-50/75"
    },
    foundation: "João 14:27 - 'Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.'"
  },
  {
    id: "proposito",
    name: "Propósito",
    description: "Descobrir e viver o plano perfeito que Deus desenhou individualmente para cada vida.",
    iconName: "Target",
    color: {
      bg: "bg-cyan-50 text-cyan-800 border-cyan-200/50",
      text: "text-cyan-800",
      border: "border-cyan-200",
      accent: "bg-cyan-600 hover:bg-cyan-700 text-white",
      lightBg: "bg-cyan-50/75"
    },
    foundation: "Efésios 2:10 - 'Pois somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus de antemão preparou para que andássemos nelas.'"
  },
  {
    id: "gratidao",
    name: "Gratidão",
    description: "Reconhecer a bondade e fidelidade do Senhor em todas as circunstâncias da jornada.",
    iconName: "Sun",
    color: {
      bg: "bg-orange-50 text-orange-800 border-orange-200/50",
      text: "text-orange-800",
      border: "border-orange-200",
      accent: "bg-orange-600 hover:bg-orange-700 text-white",
      lightBg: "bg-orange-50/75"
    },
    foundation: "1 Tessalonicenses 5:18 - 'Em tudo deem graças, porque esta é a vontade de Deus in Cristo Jesus para com vocês.'"
  },
  {
    id: "identidade",
    name: "Identidade em Cristo",
    description: "Compreender quem você realmente é: amado, escolhido, resgatado e co-herdeiro com Cristo.",
    iconName: "User",
    color: {
      bg: "bg-rose-50 text-rose-800 border-rose-200/50",
      text: "text-rose-800",
      border: "border-rose-200",
      accent: "bg-rose-600 hover:bg-rose-700 text-white",
      lightBg: "bg-rose-50/75"
    },
    foundation: "2 Coríntios 5:17 - 'E assim, se alguém está em Cristo, é nova criatura; as coisas antigas já passaram; eis que se fizeram novas.'"
  }
];

export const VERSES: BibleVerse[] = [
  {
    id: "v1",
    reference: "Filipenses 4:13",
    text: "Tudo posso naquele que me fortalece.",
    book: "Filipenses",
    chapter: 4,
    verse: 13,
    themeIds: ["fe", "proposito"]
  },
  {
    id: "v2",
    reference: "João 3:16",
    text: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
    book: "João",
    chapter: 3,
    verse: 16,
    themeIds: ["amor", "graca"]
  },
  {
    id: "v3",
    reference: "Romanos 8:28",
    text: "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.",
    book: "Romanos",
    chapter: 8,
    verse: 28,
    themeIds: ["proposito", "esperanca", "amor"]
  },
  {
    id: "v4",
    reference: "Salmos 23:1",
    text: "O Senhor é o meu pastor; nada me faltará.",
    book: "Salmos",
    chapter: 23,
    verse: 1,
    themeIds: ["paz", "fe"]
  },
  {
    id: "v5",
    reference: "Isaías 40:31",
    text: "Mas os que esperam no Senhor renovam as suas forças, sobem com asas como águias, correm e não se cansam, caminham e não se fatigam.",
    book: "Isaías",
    chapter: 40,
    verse: 31,
    themeIds: ["esperanca", "fe"]
  },
  {
    id: "v6",
    reference: "1 João 1:9",
    text: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.",
    book: "1 João",
    chapter: 1,
    verse: 9,
    themeIds: ["perdao", "graca"]
  },
  {
    id: "v7",
    reference: "Filipenses 4:6",
    text: "Não andem ansiosos por coisa alguma; antes, em tudo, sejam os vossos pedidos conhecidos diante de Deus pela oração e súplica, com ações de graças.",
    book: "Filipenses",
    chapter: 4,
    verse: 6,
    themeIds: ["oracao", "gratidao", "paz"]
  },
  {
    id: "v8",
    reference: "Efésios 2:8",
    text: "Porque pela graça vocês são salvos, mediante a fé; e isto não vem de vocês; é dom de Deus.",
    book: "Efésios",
    chapter: 2,
    verse: 8,
    themeIds: ["graca", "fe"]
  },
  {
    id: "v9",
    reference: "Salmos 46:1",
    text: "Deus é o nosso refúgio e fortaleza, socorro bem presente nas tribulações.",
    book: "Salmos",
    chapter: 46,
    verse: 1,
    themeIds: ["paz", "fe", "esperanca"]
  },
  {
    id: "v10",
    reference: "Provérbios 3:5",
    text: "Confie no Senhor de todo o seu coração e não se apoie no seu próprio entendimento.",
    book: "Provérbios",
    chapter: 3,
    verse: 5,
    themeIds: ["fe", "paz"]
  },
  {
    id: "v11",
    reference: "Mateus 6:33",
    text: "Busquem, pois, em primeiro lugar o seu Reino e a sua justiça, e todas estas coisas lhes serão acrescentadas.",
    book: "Mateus",
    chapter: 6,
    verse: 33,
    themeIds: ["proposito", "fe"]
  },
  {
    id: "v12",
    reference: "Gálatas 2:20",
    text: "Fui crucificado com Cristo. Assim, já não sou eu quem vive, mas Cristo vive em mim. A vida que agora vivo na carne, vivo-a pela fé no filho de Deus, que me amou e se entregou por mim.",
    book: "Gálatas",
    chapter: 2,
    verse: 20,
    themeIds: ["identidade", "fe", "amor"]
  },
  {
    id: "v13",
    reference: "1 Coríntios 13:4",
    text: "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha.",
    book: "1 Coríntios",
    chapter: 13,
    verse: 4,
    themeIds: ["amor"]
  },
  {
    id: "v14",
    reference: "Jeremias 29:11",
    text: "Porque sou eu que conheço os planos que tenho para vocês', diz o Senhor, 'planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.'",
    book: "Jeremias",
    chapter: 29,
    verse: 11,
    themeIds: ["esperanca", "proposito"]
  },
  {
    id: "v15",
    reference: "Salmos 100:4",
    text: "Entrem por suas portas com ações de graças e em seus átrios com louvor; deem-lhe graças e bendigam o seu nome.",
    book: "Salmos",
    chapter: 100,
    verse: 4,
    themeIds: ["gratidao", "oracao"]
  },
  {
    id: "v16",
    reference: "Colossenses 3:17",
    text: "E tudo o que fizerem, seja em palavra ou em ação, façam-no em nome do Senhor Jesus, dando graças a Deus Pai por meio dele.",
    book: "Colossenses",
    chapter: 3,
    verse: 17,
    themeIds: ["gratidao", "proposito"]
  },
  {
    id: "v17",
    reference: "Mateus 11:28",
    text: "Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.",
    book: "Mateus",
    chapter: 11,
    verse: 28,
    themeIds: ["paz", "graca"]
  },
  {
    id: "v18",
    reference: "2 Coríntios 12:9",
    text: "Mas ele me disse: 'Minha graça é suficiente para você, pois o meu poder se aperfeiçoa na fraqueza'. Portanto, eu me gloriarei ainda mais alegremente em minhas fraquezas, para que o poder de Cristo repouse em mim.",
    book: "2 Coríntios",
    chapter: 12,
    verse: 9,
    themeIds: ["graca", "fe", "identidade"]
  },
  {
    id: "v19",
    reference: "1 Pedro 5:7",
    text: "Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.",
    book: "1 Pedro",
    chapter: 5,
    verse: 7,
    themeIds: ["paz", "oracao"]
  },
  {
    id: "v20",
    reference: "Josué 1:9",
    text: "Não fui eu que ordenei a você? Seja forte e corajoso! Não se apavore nem desanime, pois o Senhor, o seu Deus, estará com você por onde você andar.",
    book: "Josué",
    chapter: 1,
    verse: 9,
    themeIds: ["fe", "esperanca"]
  },
  {
    id: "v21",
    reference: "Salmos 119:105",
    text: "Lâmpada para os meus pés é a tua palavra e, luz para os meus caminhos.",
    book: "Salmos",
    chapter: 119,
    verse: 105,
    themeIds: ["proposito", "fe"]
  },
  {
    id: "v22",
    reference: "Efésios 1:4",
    text: "Porque Deus nos escolheu nele antes da criação do mundo, para sermos santos e irrepreensíveis em sua presença.",
    book: "Efésios",
    chapter: 1,
    verse: 4,
    themeIds: ["identidade", "amor"]
  },
  {
    id: "v23",
    reference: "Tiago 1:5",
    text: "Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá livremente, de boa vontade; e lhe será concedida.",
    book: "Tiago",
    chapter: 1,
    verse: 5,
    themeIds: ["oracao", "graca"]
  },
  {
    id: "v24",
    reference: "Romanos 12:2",
    text: "Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente, para que sejam capazes de experimentar e comprovar a boa, agradável e perfeita vontade de Deus.",
    book: "Romanos",
    chapter: 12,
    verse: 2,
    themeIds: ["proposito", "identidade"]
  },
  {
    id: "v25",
    reference: "Mateus 18:21-22",
    text: "Então Pedro aproximou-se de Jesus e perguntou: 'Senhor, quantas vezes deverei perdoar a meu irmão quando ele pecar contra mim? Até sete vezes?' Jesus respondeu: 'Eu digo a você: Não até sete, mas até setenta vezes sete'.",
    book: "Mateus",
    chapter: 18,
    verse: 21,
    themeIds: ["perdao"]
  },
  {
    id: "v26",
    reference: "1 João 4:19",
    text: "Nós amamos porque ele nos amou primeiro.",
    book: "1 João",
    chapter: 4,
    verse: 19,
    themeIds: ["amor", "identidade"]
  },
  {
    id: "v27",
    reference: "Salmos 103:12",
    text: "Quanto o Oriente está longe do Ocidente, tanto ele afasta de nós as nossas transgressões.",
    book: "Salmos",
    chapter: 103,
    verse: 12,
    themeIds: ["perdao", "graca"]
  },
  {
    id: "v28",
    reference: "Filipenses 1:6",
    text: "Estou convencido de que aquele que começou boa obra em vocês vai completá-la até o dia de Cristo Jesus.",
    book: "Filipenses",
    chapter: 1,
    verse: 6,
    themeIds: ["esperanca", "proposito", "fe"]
  },
  {
    id: "v29",
    reference: "Romanos 8:1",
    text: "Portanto, agora já não há condenação para os que estão em Cristo Jesus.",
    book: "Romanos",
    chapter: 8,
    verse: 1,
    themeIds: ["identidade", "graca", "perdao"]
  },
  {
    id: "v30",
    reference: "Hebreus 11:6",
    text: "Sem fé é impossível agradar a Deus, pois quem dele se aproxima precisa crer que ele existe e que recompensa aqueles que o buscam.",
    book: "Hebreus",
    chapter: 11,
    verse: 6,
    themeIds: ["fe"]
  }
];

export const FALLBACK_EXPLANATIONS: Record<string, Omit<VerseExplanation, "verseId">> = {
  v1: {
    explanation: "Este versículo de Paulo, escrito na prisão em Roma, aborda a verdadeira fonte de contentamento e força do crente. Paulo argumenta que consegue suportar qualquer circunstância — seja abundância ou escassez — porque sua capacidade não se origina de seus recursos humanos, mas do sustento contínuo de Cristo.",
    practicalApplication: "Em tempos de adversidade ou cansaço, podemos confiar que Deus proverá a energia e o discernimento necessários. Isso não é um passe livre para alcançar conquistas egoístas, mas sim uma garantia de que temos forças para fazer a vontade d'Ele.",
    historicalContext: "O apóstolo escreveu esta carta à igreja de Filipos por volta de 61 d.C., agradecendo pelas ofertas e compartilhando como aprendeu o segredo do contentamento espiritual sob o domínio romano."
  },
  v2: {
    explanation: "Considerado o coração do Evangelho, João 3:16 encapsula o plano redentor de Deus impulsionado pelo amor incondicional. A salvação eterna é apresentada como uma dádiva acessível a todo aquele que deposita sua fé sincera no Filho unigênito, Jesus Cristo.",
    practicalApplication: "O amor de Deus por nós é proativo e custoso. Diante de sentimentos de rejeição ou solidão, lembre-se de que o Criador do universo valorizou você a ponto de entregar Seu próprio Filho por sua vida.",
    historicalContext: "Esta declaração ocorre no contexto do diálogo noturno entre Jesus e Nicodemos, um importante líder religioso dos judeus que buscava compreender o verdadeiro nascimento espiritual."
  },
  v3: {
    explanation: "Romanos 8:28 traz uma das maiores promessas de consolo na Bíblia. O apóstolo Paulo afirma que, sob a soberania divina, até os momentos de sofrimento e dor são coordenados para gerar um benefício final de santificação e glorificação para aqueles que amam a Deus.",
    practicalApplication: "Mesmo diante de tragédias e incertezas, podemos descansar na certeza de que Deus não perdeu o controle. Ele está ativamente tecendo todos os acontecimentos para o nosso crescimento espiritual.",
    historicalContext: "A carta aos Romanos foi redigida de Corinto por volta de 57 d.C. O capítulo 8 serve como o clímax teológico sobre a vida guiada pelo Espírito Santo em meio aos sofrimentos do presente século."
  },
  v4: {
    explanation: "O Salmo 23 é uma bela metáfora do cuidado pastoral de Deus. Ao se identificar como pastor, o Senhor assume a responsabilidade de guiar, alimentar, proteger e restaurar as forças de Suas ovelhas, garantindo que nada essencial lhes falte.",
    practicalApplication: "Permita que o Senhor guie suas decisões diárias. Descansar no Pastor significa confiar que o sustento diário e a paz emocional são providos por Ele, eliminando a ansiedade crônica.",
    historicalContext: "Atribuído ao Rei Davi, que passou sua juventude como pastor de ovelhas, o Salmo reflete a profunda intimidade e confiança adquiridas no deserto da Judeia."
  },
  v5: {
    explanation: "Isaías conforta o povo exilado lembrando que a força humana é finita e falha, mas a força divina é inesgotável. Esperar no Senhor envolve uma atitude de confiança ativa e paciente que resulta em revigoramento físico, mental e espiritual.",
    practicalApplication: "Se você se sente exausto pelos desafios da vida, pare de tentar resolver tudo com seu próprio esforço. Tire momentos para focar na soberania de Deus e receba a renovação das suas forças.",
    historicalContext: "Escrito durante o período do exílio babilônico (século VI a.C.), o texto visava encorajar um povo desanimado e sem pátria a manter a esperança na promessa de retorno e restauração."
  },
  v6: {
    explanation: "Este versículo estabelece a confissão como o caminho para restaurar a comunhão quebrada pelo pecado. João enfatiza o caráter de Deus: Ele é fiel às Suas promessas e justo ao perdoar com base no sacrifício purificador de Jesus.",
    practicalApplication: "Não esconda seus erros ou falhas sob a culpa. A confissão sincera a Deus limpa a consciência e liberta do fardo do erro, permitindo um novo começo em Sua presença divina.",
    historicalContext: "A primeira epístola de João foi escrita perto do fim do primeiro século d.C. para combater falsos ensinamentos (gnosticismo primitivo) que negavam a realidade do pecado e a encarnação de Jesus."
  },
  v7: {
    explanation: "Paulo apresenta um antídoto prático para a ansiedade: a oração fervorosa unida à gratidão. Em vez de permitir que a preocupação domine a mente, o crente é incentivado a transferir suas petições aos cuidados de Deus.",
    practicalApplication: "Sempre que a ansiedade bater à porta, converta-a em uma conversa com Deus. Liste seus motivos de oração e não se esqueça de agradecer pelas bênçãos que você já recebeu.",
    historicalContext: "Instruções dadas aos crentes de Filipos, que enfrentavam perseguição local e tensões na comunidade, enquanto o próprio Paulo estava acorrentado aguardando julgamento imperial."
  },
  v8: {
    explanation: "Este clássico texto paulino resume a doutrina da salvação: ela é um presente totalmente imerecido (graça), recebido por meio da fé, e não o resultado de méritos próprios ou de boas ações acumuladas.",
    practicalApplication: "Sua aceitação por Deus não depende do seu desempenho ou perfeição moral, mas do amor soberano d'Ele. Viva com liberdade e expresse boas obras como resposta de amor, não como moeda de troca.",
    historicalContext: "A carta aos Efésios foi escrita pelo apóstolo Paulo de sua prisão em Roma, com o intuito de expandir a visão espiritual da igreja sobre sua gloriosa identidade coletiva em Cristo."
  },
  v9: {
    explanation: "O Salmo 46 celebra a segurança inabalável daqueles que pertencem ao Senhor. Deus não promete nos isentar de tempestades ou terremotos na vida, mas promete ser o refúgio onde nos abrigamos e a força para resistir.",
    practicalApplication: "Nos momentos de crise aguda, mude o foco das notícias e do caos ao seu redor para a imutabilidade do caráter de Deus. Ele é o seu refúgio seguro agora mesmo.",
    historicalContext: "Provavelmente composto após uma grande libertação militar de Jerusalém (como a ameaça assíria sob o rei Ezequias), o Salmo enfatiza a proteção sobrenatural do Templo de Deus."
  },
  v10: {
    explanation: "Este provérbio nos chama a uma entrega total da nossa capacidade de discernimento e controle. Confiar de todo o coração significa depositar plena lealdade em Deus, reconhecendo que a sabedoria d'Ele supera nossa visão limitada.",
    practicalApplication: "Muitas vezes tomamos decisões baseados apenas no que parece lógico para nós. Lembre-se de consultar a Deus através da Bíblia e da oração, permitindo que Ele guie seus passos.",
    historicalContext: "Tradicionalmente associado ao Rei Salomão, este livro de sabedoria servia como um manual de instrução prática para os jovens de Israel aprenderem a viver com retidão e temor."
  },
  v11: {
    explanation: "Jesus instrui Seus discípulos a reordenarem suas prioridades. A ansiedade sobre as necessidades físicas básicas (comida, vestuário, abrigo) é dissipada quando nos dedicamos inteiramente a viver sob a justiça e o governo de Deus.",
    practicalApplication: "Avalie onde você tem investido a maior parte do seu tempo e preocupação. Colocar o Reino de Deus em primeiro lugar trará uma ordem divina que cuidará naturalmente das demais áreas da vida.",
    historicalContext: "Parte do famoso Sermão do Monte (Mateus 5 a 7), proferido nas colinas da Galileia, onde Jesus apresentou a nova ética e a cultura contracorrente do Seu Reino."
  },
  v12: {
    explanation: "Paulo descreve a união mística do crente com Cristo na cruz. A antiga natureza pecaminosa foi desfeita, dando lugar a uma nova vida habitada e capacitada pelo próprio Cristo Jesus através da fé diária.",
    practicalApplication: "Você não precisa lutar sozinho para tentar agradar a Deus; o próprio Cristo deseja viver a vida d'Ele através de você. Entregue o controle de suas vontades a Ele diariamente.",
    historicalContext: "Gálatas foi escrita por Paulo para combater o ensino legalista que exigia que os cristãos gentios seguissem rituais da Lei mosaica para garantir a salvação integral."
  },
  v13: {
    explanation: "Paulo personifica o amor (ágape) descrevendo-o não como um sentimento volátil, mas como uma escolha ativa caracterizada por paciência, generosidade, humildade e altruísmo prático nos relacionamentos cotidianos.",
    practicalApplication: "O amor bíblico é medido por nossas ações em relação aos outros, especialmente quando é difícil ser paciente ou amável. Pratique demonstrar paciência hoje mesmo com alguém próximo.",
    historicalContext: "Diante de uma igreja em Corinto profundamente dividida por orgulho e imaturidade espiritual, Paulo escreve este capítulo como o caminho mais excelente para o exercício dos dons."
  },
  v14: {
    explanation: "Nesta carta pastoral, Deus revela que Seu coração para com Seu povo exilado não é de ira ou destruição, mas de paz, esperança e um futuro restaurado, mesmo em meio à disciplina temporária.",
    practicalApplication: "Os atrasos ou momentos difíceis na vida não significam que Deus desistiu de você. Ele tem planos bons e eternos para sua vida; confie na fidelidade d'Ele no longo prazo.",
    historicalContext: "Enviada pelo profeta Jeremias de Jerusalém para os judeus que haviam sido deportados para a Babilônia, exortando-os a se estabelecerem e a buscarem a paz da cidade exilada."
  },
  v15: {
    explanation: "Este Salmo exorta toda a criação a prestar adoração ao Senhor. A gratidão é apresentada como a chave que abre os átrios de Deus, sintonizando nossos corações com a bondade e a misericórdia imutáveis d'Ele.",
    practicalApplication: "Comece suas orações expressando gratidão pelo que Deus é e pelo que Ele tem feito, em vez de focar apenas em sua lista de pedidos. A gratidão muda a atmosfera do seu coração.",
    historicalContext: "Originalmente usado no culto de ação de graças no Templo em Jerusalém, onde o povo entrava fisicamente pelos átrios sagrados cantando louvores de comunhão."
  },
  v16: {
    explanation: "Paulo ensina que a vida cristã não se divide entre o sagrado e o secular. Todas as atividades diárias, desde o trabalho até as conversações informais, devem refletir o caráter de Cristo Jesus em espírito de gratidão.",
    practicalApplication: "Amanhã, ao realizar suas tarefas profissionais ou domésticas cotidianas, faça-as com excelência e dedicação como se estivesse servindo diretamente ao próprio Jesus.",
    historicalContext: "Escrito aos Colossenses para encorajar a comunidade a amadurecer na fé e a rejeitar doutrinas ascéticas e místicas que distorciam a suficiência plena de Cristo."
  },
  v17: {
    explanation: "Jesus oferece um convite terno e revolucionário para aqueles que carregam o peso do legalismo religioso e das pressões da vida. Seu jugo é suave e Seu fardo leve, focado na graça e no descanso interior.",
    practicalApplication: "Se você se sente exausto pelas expectativas e cobranças do dia a dia, entregue suas preocupações a Jesus e aprenda a descansar na aceitação incondicional d'Ele.",
    historicalContext: "Proferido em um momento de oposição das lideranças religiosas da Judeia, que impunham centenas de regras rituais opressivas sobre a vida do povo comum."
  },
  v18: {
    explanation: "Paulo compartilha sua experiência com um 'espinho na carne'. A resposta de Deus revela que a força divina opera perfeitamente onde há fraqueza e humildade humana, tornando a graça o sustento definitivo do apóstolo.",
    practicalApplication: "Suas limitações ou sofrimentos não impedem o agir de Deus; pelo contrário, são oportunidades para que o poder d'Ele se manifeste visivelmente através de sua vida confiante.",
    historicalContext: "Nesta carta intensamente pessoal, Paulo defende seu apostolado contra opositores em Corinto, mostrando que a verdadeira marca de um servo é o sofrimento sofrido por amor ao Evangelho."
  },
  v19: {
    explanation: "Pedro instrui os crentes a transferirem ativamente suas preocupações para os ombros de Deus. A base dessa entrega é a certeza de que o Pai tem um cuidado pessoal, atento e minucioso sobre cada detalhe de nossas vidas.",
    practicalApplication: "Identifique qual preocupação específica está tirando seu sono hoje. Faça uma oração entregando-a deliberadamente a Deus e confie que Ele cuidará disso perfeitamente.",
    historicalContext: "Escrita para consolar comunidades cristãs dispersas pela Ásia Menor, que sofriam sob crescentes hostilidades e perseguições sociais e políticas do Império Romano."
  },
  v20: {
    explanation: "Deus encoraja Josué diante da monumental tarefa de liderar Israel após a morte de Moisés. A fonte da coragem de Josué não deveria ser sua própria capacidade militar, mas a promessa da presença contínua de Deus.",
    practicalApplication: "Quando enfrentar transições desafiadoras, novos começos ou decisões difíceis, lembre-se de que a presença do Senhor acompanha você e capacita sua jornada passo a passo.",
    historicalContext: "Ocorre no início do livro de Josué (cerca de 1400 a.C.), na transição de liderança no limiar da entrada na Terra Prometida de Canaã após 40 anos no deserto."
  },
  v21: {
    explanation: "O salmista expressa que a Palavra de Deus serve como uma lâmpada e uma luz. Ela não apenas nos mostra o local onde pisar no presente (lâmpada), mas também clareia o horizonte da nossa jornada de vida (luz).",
    practicalApplication: "Busque orientação nas Escrituras antes de tomar decisões importantes. A Bíblia traz princípios imutáveis que iluminam nossas escolhas e evitam caminhos de destruição moral.",
    historicalContext: "O Salmo 119 é o maior capítulo da Bíblia, estruturado como um poema acróstico hebraico dedicado inteiramente a exaltar a beleza, utilidade e perfeição das Leis de Deus."
  },
  v22: {
    explanation: "Efésios revela que nosso relacionamento com Deus foi planejado na eternidade. Fomos escolhidos com amor e com o propósito nobre de vivermos de forma santa, íntegra e reconciliada diante do Pai.",
    practicalApplication: "Sua existência não é um acidente de percurso. Deus planejou amar você antes mesmo da fundação do universo. Encontre sua real segurança e autoestima no amor eterno d'Ele.",
    historicalContext: "Carta circular enviada às igrejas da região da Ásia Menor, destacando a reconciliação universal promovida por Cristo na cruz entre Deus, judeus e gentios."
  },
  v23: {
    explanation: "Tiago nos encoraja a buscar a sabedoria divina por meio da oração sincera. Deus é retratado como um doador generoso, que não nos repreende por nossas dúvidas ou fraquezas intelectuais e espirituais.",
    practicalApplication: "Quando não souber qual decisão tomar em sua carreira, finanças ou relacionamentos, peça sabedoria a Deus. Ele se alegra em abrir seus olhos e direcionar seu entendimento prático.",
    historicalContext: "Escrita por Tiago, irmão de Jesus e líder da igreja em Jerusalém, esta carta tem um caráter prático similar ao livro de Provérbios, focada na foi viva demonstrada por obras."
  },
  v24: {
    explanation: "Paulo adverte os crentes a resistirem à pressão de conformidade com a cultura corrupta ao redor. A verdadeira transformação de vida ocorre de dentro para fora, através da renovação de nossa mentalidade e cosmovisão.",
    practicalApplication: "Filtre os conteúdos que você consome diariamente (mídia, conversas, filosofias). Preencha sua mente com o que é verdadeiro e nobre para que você viva alinhado à perfeita vontade de Deus.",
    historicalContext: "Servindo como transição para a parte prática de Romanos (capítulos 12-16), Paulo exorta os crentes a oferecerem seus próprios corpos como sacrifícios vivos de adoração racional."
  },
  v25: {
    explanation: "Jesus responde a Pedro com uma expressão hiperbólica indicando que o perdão dentro da comunidade da fé não deve ser contabilizado ou limitado, mas deve fluir de forma abundante e restauradora.",
    practicalApplication: "Guardar ressentimentos adoece a alma e bloqueia a comunhão. Escolha liberar perdão àqueles que falharam com você, lembrando-se da imensa dívida de pecado que Deus já lhe perdoou.",
    historicalContext: "A resposta de Jesus contrasta fortemente com o ensino rabínico da época, que sugeria que perdoar uma mesma ofensa por três vezes já demonstrava extrema generosidade."
  },
  v26: {
    explanation: "Este versículo define a fonte de toda a nossa capacidade de amar. O amor humano é derivado e reflexivo; só conseguimos amar verdadeiramente a Deus e ao próximo porque fomos primeiramente alvo de Seu amor perfeito.",
    practicalApplication: "Se você tem dificuldades para amar ou aceitar as pessoas ao seu redor, busque primeiro mergulhar no amor que Deus tem por você. Esse amor transbordará naturalmente aos outros.",
    historicalContext: "João escreve esta carta para combater heresias e reassegurar os crentes de que o amor prático fraternal é a maior evidência visível de que alguém nasceu de Deus."
  },
  v27: {
    explanation: "Usando uma metáfora geográfica de distâncias infinitas para a época, o salmista ilustra a totalidade do perdão de Deus. Quando Ele nos perdoa, remove completamente a culpa e o peso de nossas transgressões passadas.",
    practicalApplication: "Deus não guarda um histórico de seus pecados passados para jogar na sua cara. Uma vez confessados e perdoados, você está livre para recomeçar sem o fantasma da condenação ou da culpa.",
    historicalContext: "O Salmo 103 é um hino litúrgico de louvor que celebra os atributos de misericórdia, compaixão e amor paciente de Deus para com a fragilidade humana."
  },
  v28: {
    explanation: "Paulo expressa profunda confiança na fidelidade de Deus em relação ao progresso espiritual dos crentes. A obra de salvação e santificação que o Espírito Santo iniciou em nós será fielmente guardada e concluída.",
    practicalApplication: "Não desanime com suas quedas temporárias ou lentidão no crescimento espiritual. Deus é fiel e continua trabalhando pacientemente em seu caráter para torná-lo semelhante a Jesus.",
    historicalContext: "A igreja de Filipos foi a primeira fundada por Paulo na Europa. Devido à forte parceria na propagação do evangelho, Paulo nutria profunda alegria e afeto por esta comunidade."
  },
  v29: {
    explanation: "Esta poderosa declaração teológica garante que a união com Cristo liberta o crente de qualquer condenação eterna ou culpa paralisante, estabelecendo-nos em uma nova posição de paz e justiça divina.",
    practicalApplication: "Rejeite as vozes de acusação que tentam fazer você se sentir rejeitado por Deus. Se você está em Cristo, sua identidade está firmada na justiça perfeita d'Ele, livre de qualquer condenação.",
    historicalContext: "Este capítulo representa o ápice da teologia de Paulo em Romanos, ligando a libertação da Lei e do pecado à gloriosa esperança da adoção e herança eterna com Cristo."
  },
  v30: {
    explanation: "O autor de Hebreus enfatiza que a fé não é opcional na vida cristã; ela é o alicerce indispensável de aproximação de Deus. Crer em Sua existência e em Sua bondade recompensadora é essencial para agradá-Lo.",
    practicalApplication: "Sua caminhada com Deus exige passos de confiança prática diários. Busque ao Senhor com a expectativa e a certeza de que Ele recompensa e acolhe com alegria aqueles que O procuram de coração.",
    historicalContext: "Escrita a cristãos de origem judaica que sofriam forte pressão social e religiosa para abandonar a foi em Jesus e retornar aos rituais do antigo judaísmo do Templo."
  }
};
