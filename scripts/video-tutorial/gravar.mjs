// Grava o vídeo tutorial do Tales Ludos construindo o jogo "Noite estrelada de Van Gogh".
// Normalmente é chamado pelo gravar.sh, que também faz o build, o corte e o MP4 final.
//
// Uso: node gravar.mjs [url-base] [pasta-com-imagens] [pasta-de-saida]
//   url-base: o site servido por "npm run preview" (padrão http://localhost:4173/)
//   pasta-com-imagens: noite-estrelada.jpg (fundo) e van-gogh.jpg (imagem da apresentação);
//     padrão: a pasta imagens/ ao lado deste script
//   CHROME: variável de ambiente com o caminho do Chrome (padrão /usr/bin/google-chrome)
//   VIDEO_LANG: língua do vídeo, pt (padrão) ou en. Define a língua da ferramenta e do jogo, o conteúdo
//     do jogo, as legendas e os textos da interface usados para achar botões e campos.
//
// Grava em três arquivos na pasta de saída: parte1.webm (até o 1º local), parte2.webm (locais 2 a 4,
// que o gravar.sh acelera) e parte3.webm (do jogo até o fim). Separar em arquivos deixa o corte exato:
// o atraso entre o relógio do script e o tempo do vídeo varia de uma gravação para outra.
import puppeteer from 'puppeteer-core'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const [BASE = 'http://localhost:4173/', ASSETS = path.join(HERE, 'imagens'), OUT = '.'] = process.argv.slice(2)
const W = 1280
const H = 720
const sleep = ms => new Promise(r => setTimeout(r, ms))

// ---- conteúdo do jogo (do pacote exportado original) --------------------------------
const GAME_PT = {
  title: 'Noite estrelada de Van Gogh',
  author: 'Prof. Luiz Eduardo da Silva',
  intro1: 'Considerado um dos artistas mais influentes da história da arte, Vincent Willem van Gogh foi um pintor ' +
    'pós-impressionista holandês nascido em 30 de março de 1853. Talentoso e genial, Vincent enfrentou diversos ' +
    'problemas de saúde e solidão e, apesar de não ter tido reconhecimento em vida, foi na arte que encontrou o amor ' +
    'que tanto procurava.',
  intro2: 'Neste jogo, estudaremos a obra "Noite estrelada" de Vincent Van Gogh.',
  marks: [
    { x: 0.0865, y: 0.7354 },
    { x: 0.3099, y: 0.2154 },
    { x: 0.5775, y: 0.6987 },
    { x: 0.8477, y: 0.2987 }
  ],
  steps: [
    {
      scene: 'A Noite Estrelada é uma pintura de Vincent van Gogh de 1889. A obra retrata a vista da janela de um quarto ' +
        'do hospício de Saint-Rémy-de-Provence, pouco antes do nascer do sol, com a adição de um vilarejo idealizado ' +
        'pelo artista. A tela faz parte da coleção permanente do Museu de Arte Moderna de Nova Iorque desde 1941. É ' +
        'considerada uma das mais famosas pinturas de Van Gogh e uma das mais icônicas da arte ocidental.',
      question: 'A pintura retrata a vista da janela do hospício de Saint-Rémy-de-Provence?',
      options: ['Sim', 'Não'],
      correct: 0,
      feedback: 'Releia o começo da cena: ela conta de onde Van Gogh via a paisagem que pintou.'
    },
    {
      scene: 'Van Gogh pintou a vista da janela em diferentes períodos do dia, sob várias condições, como na alvorada, ' +
        'anoitecer, dias ensolarados, nublados, ventosos e num dia chuvoso. O elemento pictórico em comum a todas ' +
        'essas pinturas e desenhos é a linha diagonal que representa as baixas colinas dos Alpilles.',
      question: 'Van Gogh pintou o quadro durante vários períodos do dia e sob diferentes condições climáticas?',
      options: ['Não', 'Sim'],
      correct: 1
    },
    {
      scene: 'A Noite Estrelada é a única noturna da série de obras da vista do quarto do hospício. Pesquisadores ' +
        'concluíram que a "estrela" mais brilhante da pintura, logo à direita do cipreste, é Vênus, o segundo ' +
        'planeta do Sistema Solar.',
      question: 'É possível afirmarmos que essa não é a única pintura que retrata a noite da série de pinturas de Van ' +
        'Gogh feitas da janela do hospício?',
      options: ['Sim', 'Não'],
      correct: 1,
      // Este é o desafio errado de propósito no jogo: o feedback aparece antes de rever a cena.
      feedback: 'Atenção: a cena diz que a Noite Estrelada é a única pintura noturna da série feita da janela do quarto.'
    },
    {
      scene: 'A lua foi uma estilização, pois registros astronômicos indicam que o astro estivera minguante giboso ' +
        'quando Van Gogh produziu a tela. O único elemento definitivamente fora do alcance daquela vista é o ' +
        'vilarejo, que teve por base um rascunho feito a partir de uma encosta acima de Saint-Rémy.',
      question: 'A representação da Lua feita por Van Gogh se trata de uma estilização por parte do pintor?',
      options: ['Sim, porque ela era minguante no momento da pintura.', 'Não. Ela era, de fato, uma lua cheia.'],
      correct: 0
    }
  ]
}

// Mesmo jogo em inglês (VIDEO_LANG=en).
const GAME_EN = {
  title: 'Van Gogh’s Starry Night',
  author: 'Prof. Luiz Eduardo da Silva',
  intro1: 'Considered one of the most influential artists in the history of art, Vincent Willem van Gogh was a Dutch ' +
    'Post-Impressionist painter born on 30 March 1853. Talented and brilliant, Vincent struggled with several health ' +
    'problems and loneliness and, although he was not recognised in his lifetime, it was in art that he found the love ' +
    'he had been searching for.',
  intro2: 'In this game, we will study the painting "The Starry Night" by Vincent van Gogh.',
  marks: [
    { x: 0.0865, y: 0.7354 },
    { x: 0.3099, y: 0.2154 },
    { x: 0.5775, y: 0.6987 },
    { x: 0.8477, y: 0.2987 }
  ],
  steps: [
    {
      scene: 'The Starry Night is an 1889 painting by Vincent van Gogh. It depicts the view from the window of a room in ' +
        'the asylum of Saint-Rémy-de-Provence, just before sunrise, with the addition of a village imagined by the ' +
        'artist. The canvas has been part of the permanent collection of the Museum of Modern Art in New York since ' +
        '1941. It is regarded as one of Van Gogh’s most famous paintings and one of the most iconic works of Western art.',
      question: 'Does the painting depict the view from the window of the asylum of Saint-Rémy-de-Provence?',
      options: ['Yes', 'No'],
      correct: 0,
      feedback: 'Read the beginning of the scene again: it tells where Van Gogh saw the landscape he painted.'
    },
    {
      scene: 'Van Gogh painted the view from his window at different times of day and in various conditions: at dawn, ' +
        'at dusk, on sunny, cloudy and windy days, and on a rainy day. The pictorial element common to all these ' +
        'paintings and drawings is the diagonal line representing the low hills of the Alpilles.',
      question: 'Did Van Gogh paint this view at various times of day and in different weather conditions?',
      options: ['No', 'Yes'],
      correct: 1
    },
    {
      scene: 'The Starry Night is the only night scene in the series of works showing the view from his room in the ' +
        'asylum. Researchers have concluded that the brightest "star" in the painting, just to the right of the ' +
        'cypress, is Venus, the second planet of the Solar System.',
      question: 'Can we say that this is not the only night painting in the series Van Gogh made from the asylum window?',
      options: ['Yes', 'No'],
      correct: 1,
      // Este é o desafio errado de propósito no jogo: o feedback aparece antes de rever a cena.
      feedback: 'Careful: the scene says The Starry Night is the only night painting in the series made from his window.'
    },
    {
      scene: 'The moon is stylised, since astronomical records show it was a waning gibbous moon when Van Gogh painted ' +
        'the canvas. The only element definitely outside that view is the village, which was based on a sketch made ' +
        'from a hillside above Saint-Rémy.',
      question: 'Is Van Gogh’s depiction of the Moon a stylisation on the painter’s part?',
      options: ['Yes, because it was waning when he painted it.', 'No. It really was a full moon.'],
      correct: 0
    }
  ]
}

// Mesmo jogo em espanhol (VIDEO_LANG=es).
const GAME_ES = {
  title: 'La noche estrellada de Van Gogh',
  author: 'Prof. Luiz Eduardo da Silva',
  intro1: 'Considerado uno de los artistas más influyentes de la historia del arte, Vincent Willem van Gogh fue un pintor ' +
    'postimpresionista neerlandés nacido el 30 de marzo de 1853. Talentoso y genial, Vincent sufrió diversos problemas ' +
    'de salud y soledad y, aunque no tuvo reconocimiento en vida, fue en el arte donde encontró el amor que tanto ' +
    'buscaba.',
  intro2: 'En este juego, estudiaremos la obra "La noche estrellada" de Vincent van Gogh.',
  marks: GAME_PT.marks,
  steps: [
    {
      scene: 'La noche estrellada es una pintura de Vincent van Gogh de 1889. La obra retrata la vista desde la ventana ' +
        'de una habitación del sanatorio de Saint-Rémy-de-Provence, poco antes del amanecer, con un pueblo idealizado ' +
        'por el artista. El lienzo forma parte de la colección permanente del Museo de Arte Moderno de Nueva York desde ' +
        '1941. Está considerada una de las pinturas más famosas de Van Gogh y una de las más icónicas del arte occidental.',
      question: '¿La pintura retrata la vista desde la ventana del sanatorio de Saint-Rémy-de-Provence?',
      options: ['Sí', 'No'],
      correct: 0,
      feedback: 'Vuelve a leer el comienzo de la escena: cuenta desde dónde veía Van Gogh el paisaje que pintó.'
    },
    {
      scene: 'Van Gogh pintó la vista desde la ventana en distintos momentos del día y en varias condiciones: al ' +
        'amanecer, al anochecer, en días soleados, nublados, ventosos y en un día lluvioso. El elemento pictórico común ' +
        'a todas estas pinturas y dibujos es la línea diagonal que representa las colinas bajas de los Alpilles.',
      question: '¿Van Gogh pintó esta vista en varios momentos del día y con distintas condiciones climáticas?',
      options: ['No', 'Sí'],
      correct: 1
    },
    {
      scene: 'La noche estrellada es la única obra nocturna de la serie de vistas desde la habitación del sanatorio. Los ' +
        'investigadores concluyeron que la "estrella" más brillante de la pintura, justo a la derecha del ciprés, es ' +
        'Venus, el segundo planeta del sistema solar.',
      question: '¿Podemos afirmar que esta no es la única pintura nocturna de la serie que Van Gogh hizo desde la ventana ' +
        'del sanatorio?',
      options: ['Sí', 'No'],
      correct: 1,
      // Este é o desafio errado de propósito no jogo: o feedback aparece antes de rever a cena.
      feedback: 'Atención: la escena dice que La noche estrellada es la única pintura nocturna de la serie hecha desde la ventana.'
    },
    {
      scene: 'La luna es una estilización, pues los registros astronómicos indican que estaba en fase menguante gibosa ' +
        'cuando Van Gogh pintó el lienzo. El único elemento que sin duda quedaba fuera de aquella vista es el pueblo, ' +
        'basado en un boceto hecho desde una ladera por encima de Saint-Rémy.',
      question: '¿La representación de la Luna que hizo Van Gogh es una estilización del pintor?',
      options: ['Sí, porque era menguante cuando la pintó.', 'No. Era, de hecho, luna llena.'],
      correct: 0
    }
  ]
}

// Mesmo jogo em francês (VIDEO_LANG=fr). Espace insécable (\u00a0) avant « ; : ! ? ».
const GAME_FR = {
  title: 'La Nuit étoilée de Van Gogh',
  author: 'Prof. Luiz Eduardo da Silva',
  intro1: 'Considéré comme l’un des artistes les plus influents de l’histoire de l’art, Vincent Willem van Gogh est un ' +
    'peintre postimpressionniste néerlandais né le 30 mars 1853. Talentueux et génial, Vincent a connu de nombreux ' +
    'problèmes de santé et la solitude et, bien qu’il n’ait pas été reconnu de son vivant, c’est dans l’art qu’il a ' +
    'trouvé l’amour qu’il cherchait tant.',
  intro2: 'Dans ce jeu, nous étudierons le tableau «\u00a0La Nuit étoilée\u00a0» de Vincent van Gogh.',
  marks: GAME_PT.marks,
  steps: [
    {
      scene: 'La Nuit étoilée est un tableau de Vincent van Gogh datant de 1889. Il représente la vue depuis la fenêtre ' +
        'd’une chambre de l’asile de Saint-Rémy-de-Provence, peu avant le lever du soleil, avec un village imaginé par ' +
        'l’artiste. La toile fait partie de la collection permanente du Museum of Modern Art de New York depuis 1941. ' +
        'Elle est considérée comme l’un des tableaux les plus célèbres de Van Gogh et l’une des œuvres les plus ' +
        'emblématiques de l’art occidental.',
      question: 'Le tableau représente-t-il la vue depuis la fenêtre de l’asile de Saint-Rémy-de-Provence\u00a0?',
      options: ['Oui', 'Non'],
      correct: 0,
      feedback: 'Relis le début de la scène\u00a0: elle dit d’où Van Gogh voyait le paysage qu’il a peint.'
    },
    {
      scene: 'Van Gogh a peint la vue depuis sa fenêtre à différents moments de la journée et dans diverses ' +
        'conditions\u00a0: à l’aube, au crépuscule, par temps ensoleillé, nuageux, venteux et un jour de pluie. ' +
        'L’élément pictural commun à tous ces tableaux et dessins est la ligne diagonale qui représente les basses ' +
        'collines des Alpilles.',
      question: 'Van Gogh a-t-il peint cette vue à plusieurs moments de la journée et par différents temps\u00a0?',
      options: ['Non', 'Oui'],
      correct: 1
    },
    {
      scene: 'La Nuit étoilée est la seule scène nocturne de la série de vues depuis la chambre de l’asile. Des ' +
        'chercheurs ont conclu que l’«\u00a0étoile\u00a0» la plus brillante du tableau, juste à droite du cyprès, est ' +
        'Vénus, la deuxième planète du Système solaire.',
      question: 'Peut-on affirmer que ce n’est pas le seul tableau nocturne de la série peinte par Van Gogh depuis la ' +
        'fenêtre de l’asile\u00a0?',
      options: ['Oui', 'Non'],
      correct: 1,
      // Este é o desafio errado de propósito no jogo: o feedback aparece antes de rever a cena.
      feedback: 'Attention\u00a0: la scène dit que La Nuit étoilée est le seul tableau nocturne de la série peinte depuis la fenêtre.'
    },
    {
      scene: 'La lune est stylisée, car les relevés astronomiques indiquent qu’elle était gibbeuse décroissante quand ' +
        'Van Gogh a peint la toile. Le seul élément qui se trouvait sans aucun doute hors de cette vue est le village, ' +
        'inspiré d’une esquisse faite depuis une colline au-dessus de Saint-Rémy.',
      question: 'La représentation de la Lune par Van Gogh est-elle une stylisation de la part du peintre\u00a0?',
      options: ['Oui, car elle était décroissante quand il l’a peinte.', 'Non. C’était vraiment la pleine lune.'],
      correct: 0
    }
  ]
}

// ---- textos por língua --------------------------------------------------------------
// ui: textos da interface (src/i18n e public/game/js/jogo.js) usados para achar botões e campos;
// cap: legendas do vídeo; card: cartões de abertura e de encerramento.
const TEXTS = {
  pt: {
    browserLang: 'pt-BR',
    game: GAME_PT,
    ui: {
      challengeType: 'Tipo de desafio',
      multipleChoice: 'Múltipla escolha',
      optionPlaceholder: 'Escreva a opção aqui',
      finishEditing: 'Finalizar edição',
      online: 'TalesLudos online',
      newGame: 'Novo jogo',
      backgroundAlt: 'Imagem de fundo',
      saveAndEditMap: 'Gravar e editar o mapa',
      preview: 'Visualizar',
      exportGame: 'Exportar jogo',
      saveFile: 'Salvar projeto em arquivo',
      startTrail: 'Começar a trilha',
      continue: 'Continuar',
      check: 'Verificar',
      reviewScene: 'Rever a cena',
      playAgain: 'Jogar de novo',
      sceneLabel: n => `Local ${n} · Cena`,
      feedbackLabel: n => `Local ${n} · Feedback`
    },
    card: {
      title: 'Como criar um jogo no Tales Ludos',
      example: 'Exemplo: “Noite estrelada de Van Gogh”',
      end: 'Agora é a sua vez!',
      endText: 'Crie o seu jogo educacional, sem cadastro e direto no navegador.'
    },
    cap: {
      scene: 'A <b>cena</b> apresenta o conteúdo daquele local: textos, imagens, links, vídeos.',
      type: 'Depois, escolha o tipo de <b>desafio</b>. Aqui, <b>múltipla escolha</b>.',
      correct: 'Marque qual é a <b>opção correta</b>…',
      feedback: 'Se quiser, escreva um <b>feedback</b> para quem errar: ele aparece antes de o jogador rever a cena.',
      finish: '…e clique em <b>Finalizar edição</b>. O editor grava tudo automaticamente.',
      home: 'Acesse o Tales Ludos no navegador. <b>Não é preciso criar conta</b>: os jogos ficam salvos no seu computador.',
      start: 'Para começar, clique em <b>TalesLudos online</b>.',
      myGames: 'Em <b>Meus jogos</b> ficam os jogos guardados neste navegador. Clique em <b>Novo jogo</b>.',
      title: 'Dê um <b>título</b> ao jogo…',
      author: '…o(s) <b>autor(es)</b>, que aparecem no aviso de <b>licença</b> CC BY-NC-SA do jogo…',
      intro: '…escreva a <b>apresentação</b>, que o jogador lê ao começar…',
      images: '…e, se quiser, insira <b>imagens</b> no texto.',
      format: 'Clique na imagem para <b>formatá-la</b>.',
      handle: 'Arraste a <b>alça</b> redonda para mudar o tamanho…',
      align: '…e use a barra de botões para <b>alinhar</b>: aqui, ao centro.',
      touch: 'Também funciona com o dedo, no <b>celular</b>. O mesmo vale para os <b>vídeos</b>.',
      background: 'Escolha a <b>imagem de fundo</b>, onde ficará o percurso: aqui, a própria pintura.',
      area: 'Por fim, a <b>área de conhecimento</b>, e <b>Gravar e editar o mapa</b>.',
      marks: 'Agora, <b>clique na imagem</b> para marcar os locais do percurso, na ordem em que o jogador vai passar.',
      redBorder: 'As marcas com <b>borda vermelha</b> ainda não têm cena nem desafio.',
      editMode: 'No modo <b>editar</b>, clique em uma marca para criar a cena e o desafio.',
      repeat: 'Faça o mesmo em cada local do percurso… <b>(acelerado)</b>',
      ready: 'Pronto: quatro locais, cada um com cena e desafio. Há também verdadeiro ou falso, lacuna, associação e resposta curta.',
      preview: 'Clique em <b>Visualizar</b> para jogar e testar o jogo.',
      gameIntro: 'O jogo começa pela <b>apresentação</b>, com as regras e o aviso de <b>licença</b>.',
      character: 'Antes de começar, o jogador <b>escolhe o personagem</b>: Cacá, Bibi, João ou Léo.',
      trail: 'Os locais viram uma <b>trilha</b> sobre a imagem. O jogador toca no local destacado.',
      readScene: 'Primeiro, ele lê a <b>cena</b>…',
      answer: '…depois responde ao <b>desafio</b> e clica em <b>Verificar</b>.',
      right: 'Acertou! O personagem <b>festeja</b>…',
      walk: '…e <b>caminha</b> até o próximo local. A cena seguinte abre sozinha.',
      wrongQ: 'E se o jogador <b>errar</b>?',
      sad: 'O personagem fica <b>triste</b> e o jogador perde uma <b>vida</b> ❤…',
      showFeedback: '…aparece o <b>feedback</b> escrito pelo autor…',
      sceneAgain: '…e a <b>cena</b> aparece de novo, para ele reler antes de tentar outra vez.',
      score: 'No fim, a <b>nota</b>. No Moodle, ela vai direto para o livro de notas.',
      saveFile: '<b>Salvar projeto em arquivo</b> (.tlud) guarda uma cópia para continuar a edição em outro computador.',
      exportGame: '<b>Exportar jogo (.zip)</b> gera o jogo pronto: publique em qualquer site ou envie ao <b>Moodle</b> como pacote SCORM.',
      moodleGrade: 'No <b>Moodle</b>, deixe a <b>Nota máxima</b> da atividade SCORM em <b>100</b>: o jogo envia a nota de 0 a 100.'
    }
  },
  en: {
    browserLang: 'en-GB',
    game: GAME_EN,
    ui: {
      challengeType: 'Challenge type',
      multipleChoice: 'Multiple choice',
      optionPlaceholder: 'Write the option here',
      finishEditing: 'Finish editing',
      online: 'TalesLudos online',
      newGame: 'New game',
      backgroundAlt: 'Background image',
      saveAndEditMap: 'Save and edit the map',
      preview: 'Preview',
      exportGame: 'Export game',
      saveFile: 'Save project to file',
      startTrail: 'Start the trail',
      continue: 'Continue',
      check: 'Check',
      reviewScene: 'Review the scene',
      playAgain: 'Play again',
      sceneLabel: n => `Stop ${n} · Scene`,
      feedbackLabel: n => `Stop ${n} · Feedback`
    },
    card: {
      title: 'How to create a game in Tales Ludos',
      example: 'Example: “Van Gogh’s Starry Night”',
      end: 'Now it’s your turn!',
      endText: 'Create your own educational game, with no sign-up and right in the browser.'
    },
    cap: {
      scene: 'The <b>scene</b> presents the content of that place: text, images, links, videos.',
      type: 'Then choose the <b>challenge</b> type. Here, <b>multiple choice</b>.',
      correct: 'Select the <b>correct option</b>…',
      feedback: 'If you like, write <b>feedback</b> for wrong answers: it appears before the player reviews the scene.',
      finish: '…and click <b>Finish editing</b>. The editor saves everything automatically.',
      home: 'Open Tales Ludos in your browser. <b>No account needed</b>: games are saved on your computer.',
      start: 'To begin, click <b>TalesLudos online</b>.',
      myGames: '<b>My games</b> lists the games stored in this browser. Click <b>New game</b>.',
      title: 'Give the game a <b>title</b>…',
      author: '…the <b>author(s)</b>, shown in the game’s CC BY-NC-SA <b>licence</b> notice…',
      intro: '…write the <b>introduction</b> the player reads at the start…',
      images: '…and, if you like, add <b>images</b> to the text.',
      format: 'Click the image to <b>format it</b>.',
      handle: 'Drag the round <b>handle</b> to resize it…',
      align: '…and use the toolbar to <b>align</b> it: here, centred.',
      touch: 'It also works with your finger on a <b>phone</b>. The same goes for <b>videos</b>.',
      background: 'Choose the <b>background image</b> for the route: here, the painting itself.',
      area: 'Finally, the <b>field of knowledge</b>, then <b>Save and edit the map</b>.',
      marks: 'Now <b>click on the image</b> to mark the places along the route, in the order the player will visit them.',
      redBorder: 'Marks with a <b>red border</b> have no scene or challenge yet.',
      editMode: 'In <b>edit</b> mode, click a mark to create its scene and challenge.',
      repeat: 'Do the same for each place along the route… <b>(sped up)</b>',
      ready: 'Done: four places, each with a scene and a challenge. There are also true or false, fill in the blank, matching and short answer.',
      preview: 'Click <b>Preview</b> to play and test the game.',
      gameIntro: 'The game starts with the <b>introduction</b>, the rules and the <b>licence</b> notice.',
      character: 'Before starting, the player <b>chooses a character</b>: Cacá, Bibi, João or Léo.',
      trail: 'The places become a <b>trail</b> over the image. The player taps the highlighted stop.',
      readScene: 'First, the player reads the <b>scene</b>…',
      answer: '…then answers the <b>challenge</b> and clicks <b>Check</b>.',
      right: 'Correct! The character <b>celebrates</b>…',
      walk: '…and <b>walks</b> to the next stop. The next scene opens on its own.',
      wrongQ: 'And what if the player gets it <b>wrong</b>?',
      sad: 'The character looks <b>sad</b> and the player loses a <b>life</b> ❤…',
      showFeedback: '…the author’s <b>feedback</b> appears…',
      sceneAgain: '…and the <b>scene</b> is shown again, so the player can reread it before trying again.',
      score: 'At the end, the <b>score</b>. In Moodle, it goes straight to the gradebook.',
      saveFile: '<b>Save project to file</b> (.tlud) keeps a copy so you can continue editing on another computer.',
      exportGame: '<b>Export game (.zip)</b> builds the finished game: publish it on any website or upload it to <b>Moodle</b> as a SCORM package.',
      moodleGrade: 'In <b>Moodle</b>, set the SCORM activity’s <b>Maximum grade</b> to <b>100</b>: the game sends a score from 0 to 100.'
    }
  },
  es: {
    browserLang: 'es-ES',
    game: GAME_ES,
    ui: {
      challengeType: 'Tipo de desafío',
      multipleChoice: 'Opción múltiple',
      optionPlaceholder: 'Escribe la opción aquí',
      finishEditing: 'Terminar edición',
      online: 'TalesLudos online',
      newGame: 'Nuevo juego',
      backgroundAlt: 'Imagen de fondo',
      saveAndEditMap: 'Guardar y editar el mapa',
      preview: 'Ver',
      exportGame: 'Exportar juego',
      saveFile: 'Guardar proyecto en archivo',
      startTrail: 'Empezar el sendero',
      continue: 'Continuar',
      check: 'Comprobar',
      reviewScene: 'Volver a ver la escena',
      playAgain: 'Jugar otra vez',
      sceneLabel: n => `Parada ${n} · Escena`,
      feedbackLabel: n => `Parada ${n} · Comentario`
    },
    card: {
      title: 'Cómo crear un juego en Tales Ludos',
      example: 'Ejemplo: “La noche estrellada de Van Gogh”',
      end: '¡Ahora te toca a ti!',
      endText: 'Crea tu juego educativo, sin registro y directamente en el navegador.'
    },
    cap: {
      scene: 'La <b>escena</b> presenta el contenido de ese lugar: textos, imágenes, enlaces, vídeos.',
      type: 'Después, elige el tipo de <b>desafío</b>. Aquí, <b>opción múltiple</b>.',
      correct: 'Marca cuál es la <b>opción correcta</b>…',
      feedback: 'Si quieres, escribe una <b>retroalimentación</b> para quien se equivoque: aparece antes de que el jugador vuelva a ver la escena.',
      finish: '…y haz clic en <b>Terminar edición</b>. El editor lo guarda todo automáticamente.',
      home: 'Abre Tales Ludos en el navegador. <b>No hace falta crear una cuenta</b>: los juegos se guardan en tu ordenador.',
      start: 'Para empezar, haz clic en <b>TalesLudos online</b>.',
      myGames: 'En <b>Mis juegos</b> están los juegos guardados en este navegador. Haz clic en <b>Nuevo juego</b>.',
      title: 'Dale un <b>título</b> al juego…',
      author: '…el <b>autor</b> o los autores, que aparecen en el aviso de <b>licencia</b> CC BY-NC-SA del juego…',
      intro: '…escribe la <b>presentación</b>, que el jugador lee al empezar…',
      images: '…y, si quieres, inserta <b>imágenes</b> en el texto.',
      format: 'Haz clic en la imagen para <b>darle formato</b>.',
      handle: 'Arrastra el <b>tirador</b> redondo para cambiar el tamaño…',
      align: '…y usa la barra de botones para <b>alinearla</b>: aquí, al centro.',
      touch: 'También funciona con el dedo, en el <b>móvil</b>. Lo mismo vale para los <b>vídeos</b>.',
      background: 'Elige la <b>imagen de fondo</b>, donde estará el recorrido: aquí, la propia pintura.',
      area: 'Por último, el <b>área de conocimiento</b>, y <b>Guardar y editar el mapa</b>.',
      marks: 'Ahora, <b>haz clic en la imagen</b> para marcar los lugares del recorrido, en el orden en que pasará el jugador.',
      redBorder: 'Las marcas con <b>borde rojo</b> aún no tienen escena ni desafío.',
      editMode: 'En el modo <b>editar</b>, haz clic en una marca para crear la escena y el desafío.',
      repeat: 'Haz lo mismo en cada lugar del recorrido… <b>(acelerado)</b>',
      ready: 'Listo: cuatro lugares, cada uno con escena y desafío. También hay verdadero o falso, rellenar huecos, asociación y respuesta corta.',
      preview: 'Haz clic en <b>Ver</b> para jugar y probar el juego.',
      gameIntro: 'El juego empieza con la <b>presentación</b>, las reglas y el aviso de <b>licencia</b>.',
      character: 'Antes de empezar, el jugador <b>elige el personaje</b>: Cacá, Bibi, João o Léo.',
      trail: 'Los lugares forman un <b>sendero</b> sobre la imagen. El jugador toca la parada destacada.',
      readScene: 'Primero, lee la <b>escena</b>…',
      answer: '…después responde al <b>desafío</b> y hace clic en <b>Comprobar</b>.',
      right: '¡Acertó! El personaje <b>lo celebra</b>…',
      walk: '…y <b>camina</b> hasta la siguiente parada. La escena siguiente se abre sola.',
      wrongQ: '¿Y si el jugador se <b>equivoca</b>?',
      sad: 'El personaje se pone <b>triste</b> y el jugador pierde una <b>vida</b> ❤…',
      showFeedback: '…aparece la <b>retroalimentación</b> escrita por el autor…',
      sceneAgain: '…y la <b>escena</b> aparece de nuevo, para releerla antes de volver a intentarlo.',
      score: 'Al final, la <b>nota</b>. En Moodle, va directamente al libro de calificaciones.',
      saveFile: '<b>Guardar proyecto en archivo</b> (.tlud) guarda una copia para seguir editando en otro ordenador.',
      exportGame: '<b>Exportar juego (.zip)</b> genera el juego listo: publícalo en cualquier sitio web o súbelo a <b>Moodle</b> como paquete SCORM.',
      moodleGrade: 'En <b>Moodle</b>, deja la <b>Calificación máxima</b> de la actividad SCORM en <b>100</b>: el juego envía la nota de 0 a 100.'
    }
  },
  fr: {
    browserLang: 'fr-FR',
    game: GAME_FR,
    ui: {
      challengeType: 'Type de défi',
      multipleChoice: 'Choix multiple',
      optionPlaceholder: 'Écrivez l’option ici',
      finishEditing: 'Terminer la modification',
      online: 'TalesLudos en ligne',
      newGame: 'Nouveau jeu',
      backgroundAlt: 'Image de fond',
      saveAndEditMap: 'Enregistrer et modifier la carte',
      preview: 'Aperçu',
      exportGame: 'Exporter le jeu',
      saveFile: 'Enregistrer le projet dans un fichier',
      startTrail: 'Commencer le parcours',
      continue: 'Continuer',
      check: 'Vérifier',
      reviewScene: 'Revoir la scène',
      playAgain: 'Rejouer',
      sceneLabel: n => `Étape ${n} · Scène`,
      feedbackLabel: n => `Étape ${n} · Commentaire`
    },
    card: {
      title: 'Comment créer un jeu dans Tales Ludos',
      example: 'Exemple\u00a0: «\u00a0La Nuit étoilée de Van Gogh\u00a0»',
      end: 'À vous de jouer\u00a0!',
      endText: 'Créez votre jeu éducatif, sans inscription et directement dans le navigateur.'
    },
    // Espace insécable (\u00a0) avant « ; : ! ? » et à l'intérieur des guillemets.
    cap: {
      scene: 'La <b>scène</b> présente le contenu de ce lieu\u00a0: textes, images, liens, vidéos.',
      type: 'Choisissez ensuite le type de <b>défi</b>. Ici, <b>choix multiple</b>.',
      correct: 'Cochez la <b>bonne réponse</b>…',
      feedback: 'Si vous le souhaitez, écrivez un <b>commentaire</b> pour qui se trompe\u00a0: il s’affiche avant que le joueur revoie la scène.',
      finish: '…et cliquez sur <b>Terminer la modification</b>. L’éditeur enregistre tout automatiquement.',
      home: 'Ouvrez Tales Ludos dans le navigateur. <b>Pas besoin de créer un compte</b>\u00a0: les jeux sont enregistrés sur votre ordinateur.',
      start: 'Pour commencer, cliquez sur <b>TalesLudos en ligne</b>.',
      myGames: '<b>Mes jeux</b> réunit les jeux stockés dans ce navigateur. Cliquez sur <b>Nouveau jeu</b>.',
      title: 'Donnez un <b>titre</b> au jeu…',
      author: '…l’<b>auteur</b> ou les auteurs, affichés dans la mention de <b>licence</b> CC BY-NC-SA du jeu…',
      intro: '…rédigez la <b>présentation</b>, que le joueur lit au départ…',
      images: '…et, si vous le souhaitez, insérez des <b>images</b> dans le texte.',
      format: 'Cliquez sur l’image pour la <b>mettre en forme</b>.',
      handle: 'Faites glisser la <b>poignée</b> ronde pour changer la taille…',
      align: '…et utilisez la barre de boutons pour l’<b>aligner</b>\u00a0: ici, au centre.',
      touch: 'Cela fonctionne aussi au doigt, sur <b>téléphone</b>. De même pour les <b>vidéos</b>.',
      background: 'Choisissez l’<b>image de fond</b>, où se trouvera le parcours\u00a0: ici, le tableau lui-même.',
      area: 'Enfin, le <b>domaine de connaissances</b>, puis <b>Enregistrer et modifier la carte</b>.',
      marks: 'Maintenant, <b>cliquez sur l’image</b> pour marquer les lieux du parcours, dans l’ordre où le joueur passera.',
      redBorder: 'Les marques à <b>bordure rouge</b> n’ont pas encore de scène ni de défi.',
      editMode: 'En mode <b>modification</b>, cliquez sur une marque pour créer sa scène et son défi.',
      repeat: 'Faites de même pour chaque lieu du parcours… <b>(accéléré)</b>',
      ready: 'Terminé\u00a0: quatre lieux, chacun avec sa scène et son défi. Il existe aussi vrai ou faux, texte à trous, association et réponse courte.',
      preview: 'Cliquez sur <b>Aperçu</b> pour jouer et tester le jeu.',
      gameIntro: 'Le jeu commence par la <b>présentation</b>, les règles et la mention de <b>licence</b>.',
      character: 'Avant de commencer, le joueur <b>choisit son personnage</b>\u00a0: Cacá, Bibi, João ou Léo.',
      trail: 'Les lieux forment un <b>parcours</b> sur l’image. Le joueur touche l’étape mise en avant.',
      readScene: 'D’abord, il lit la <b>scène</b>…',
      answer: '…puis il répond au <b>défi</b> et clique sur <b>Vérifier</b>.',
      right: 'Bonne réponse\u00a0! Le personnage <b>fait la fête</b>…',
      walk: '…et <b>marche</b> jusqu’à l’étape suivante. La scène suivante s’ouvre toute seule.',
      wrongQ: 'Et si le joueur se <b>trompe</b>\u00a0?',
      sad: 'Le personnage devient <b>triste</b> et le joueur perd une <b>vie</b> ❤…',
      showFeedback: '…le <b>commentaire</b> écrit par l’auteur apparaît…',
      sceneAgain: '…puis la <b>scène</b> revient, pour la relire avant de réessayer.',
      score: 'À la fin, la <b>note</b>. Dans Moodle, elle va directement dans le carnet de notes.',
      saveFile: '<b>Enregistrer le projet dans un fichier</b> (.tlud) garde une copie pour continuer sur un autre ordinateur.',
      exportGame: '<b>Exporter le jeu (.zip)</b> crée le jeu terminé\u00a0: publiez-le sur n’importe quel site ou envoyez-le dans <b>Moodle</b> comme paquet SCORM.',
      moodleGrade: 'Dans <b>Moodle</b>, réglez la <b>Note maximale</b> de l’activité SCORM sur <b>100</b>\u00a0: le jeu envoie une note de 0 à 100.'
    }
  }
}
const VIDEO_LANG = process.env.VIDEO_LANG || 'pt'
if (!TEXTS[VIDEO_LANG]) throw new Error(`VIDEO_LANG inválido: ${VIDEO_LANG} (use pt, en, es ou fr)`)
const { game: GAME, ui: UI, cap: CAP, card: CARD, browserLang } = TEXTS[VIDEO_LANG]

// ---- camada sobreposta: legenda, cursor e cartões (cores da marca) ----------------------
const OVERLAY = () => {
  const css = `
    #tl-cap{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);max-width:1060px;z-index:2147483646;
      background:rgba(44,29,99,.94);color:#fff;font:600 25px/1.35 Inter,system-ui,sans-serif;padding:13px 26px;
      border-radius:14px;text-align:center;transition:opacity .35s;opacity:0;pointer-events:none}
    #tl-cap.on{opacity:1}
    #tl-cap b{color:#f39a75}
    html.tl-game #tl-cap{left:14px;bottom:auto;top:50%;transform:translateY(-50%);width:205px;max-width:205px;font-size:19px;padding:14px 16px;text-align:left}
    #tl-cur{position:fixed;left:0;top:0;width:28px;height:28px;z-index:2147483647;pointer-events:none;
      transition:transform .7s cubic-bezier(.45,.05,.25,1)}
    #tl-cur svg{filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}
    .tl-ripple{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;z-index:2147483646;
      border:3px solid #e57145;pointer-events:none;animation:tlr .55s ease-out forwards}
    @keyframes tlr{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
    #tl-card{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;
      background:#5a3aba;color:#fff;font-family:Inter,system-ui,sans-serif;text-align:center;
      transition:opacity .6s;opacity:0;pointer-events:none;padding:40px}
    #tl-card.on{opacity:1}
    #tl-card.on ~ #tl-cur{opacity:0}
    #tl-card img{height:150px;margin-bottom:34px}
    #tl-card h1{font-size:52px;font-weight:800;margin:0 0 16px;letter-spacing:-.02em}
    #tl-card p{font-size:27px;margin:0;opacity:.9}
    #tl-card .url{margin-top:30px;background:#e57145;color:#2c1d63;font-weight:800;padding:12px 28px;border-radius:999px;font-size:25px}
  `
  const root = () => document.documentElement
  const init = () => {
    if (document.getElementById('tl-cur')) return
    if (!document.querySelector('link[href*="family=Inter"]')) {
      const f = document.createElement('link'); f.rel = 'stylesheet'
      f.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap'; root().appendChild(f)
    }
    const st = document.createElement('style'); st.textContent = css; root().appendChild(st)
    const cap = document.createElement('div'); cap.id = 'tl-cap'; root().appendChild(cap)
    const card = document.createElement('div'); card.id = 'tl-card'; root().appendChild(card)
    const cur = document.createElement('div'); cur.id = 'tl-cur'
    cur.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24"><path d="M4 2l15 9.5-6.6 1.3 3.9 7.4-2.6 1.4-3.9-7.5L4 19z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'
    root().appendChild(cur)
    const saved = JSON.parse(sessionStorage.getItem('tl-cur') || '[640,360]')
    cur.style.transition = 'none'
    cur.style.transform = `translate(${saved[0]}px,${saved[1]}px)`
    requestAnimationFrame(() => { cur.style.transition = '' })
  }
  window.__tl = {
    init,
    cursor(x, y, ms = 700) {
      init()
      const cur = document.getElementById('tl-cur')
      cur.style.transitionDuration = ms + 'ms'
      cur.style.transform = `translate(${x}px,${y}px)`
      sessionStorage.setItem('tl-cur', JSON.stringify([x, y]))
    },
    ripple(x, y) {
      const r = document.createElement('div'); r.className = 'tl-ripple'
      r.style.left = x + 'px'; r.style.top = y + 'px'; root().appendChild(r)
      setTimeout(() => r.parentNode && r.parentNode.removeChild(r), 600)
    },
    caption(html) {
      init()
      const cap = document.getElementById('tl-cap')
      if (!html) { cap.classList.remove('on'); return }
      cap.innerHTML = html; cap.classList.add('on')
    },
    gameMode() {
      root().classList.add('tl-game')
    },
    card(html, instant) {
      init()
      const card = document.getElementById('tl-card')
      if (!html) { card.classList.remove('on'); return }
      if (instant) { card.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { card.style.transition = '' })) }
      card.innerHTML = html; card.classList.add('on')
    }
  }
  window.open = () => window // visualização na mesma aba, para seguir na gravação
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
}

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  headless: 'new',
  // No Linux o Chrome ignora --lang e usa LANGUAGE para os textos próprios (ex.: o botão do campo de arquivo).
  env: { ...process.env, LANGUAGE: browserLang.replace('-', '_') },
  args: [`--window-size=${W},${H}`, '--hide-scrollbars', `--lang=${browserLang}`]
})
const page = await browser.newPage()
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })
await page.evaluateOnNewDocument(OVERLAY)
// Língua da ferramenta e do jogo (mesma chave usada por src/i18n e public/game).
await page.evaluateOnNewDocument(lang => { try { localStorage.setItem('talesludos-idioma', lang) } catch {} }, VIDEO_LANG)
const cdp = await page.createCDPSession()
await cdp.send('Browser.setDownloadBehavior', { behavior: 'deny' }).catch(() => {})

let cx = 640, cy = 360
let SPEED = 650
const tl = (fn, ...args) => page.evaluate((fn, args) => window.__tl[fn](...args), fn, args)
const caption = async (html, hold = 0) => { await tl('caption', html); if (hold) await sleep(hold) }
const card = async (html, hold = 0) => { await tl('card', html); if (hold) await sleep(hold) }
const LOGO = `${BASE}images/marca/logo-fundo-colorido.svg`

async function moveTo(x, y, ms = SPEED) {
  await tl('cursor', x, y, ms)
  const steps = 12
  for (let i = 1; i <= steps; i++) await page.mouse.move(cx + ((x - cx) * i) / steps, cy + ((y - cy) * i) / steps)
  cx = x; cy = y
  await sleep(ms + 80)
}

async function centerOf(target) {
  const el = typeof target === 'string' ? await page.waitForSelector(target, { visible: true }) : target
  await el.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  await sleep(SPEED < 600 ? 450 : 650)
  const b = await el.boundingBox()
  return { el, x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) }
}

async function dragTo(fromX, fromY, toX, toY, steps = 28) {
  await moveTo(fromX, fromY)
  await tl('ripple', fromX, fromY)
  await page.mouse.down()
  for (let i = 1; i <= steps; i++) {
    const x = fromX + ((toX - fromX) * i) / steps
    const y = fromY + ((toY - fromY) * i) / steps
    await tl('cursor', x, y, 40)
    await page.mouse.move(x, y)
    await sleep(45)
  }
  await page.mouse.up()
  cx = toX; cy = toY
  await sleep(400)
}

async function clickAt(x, y) {
  await moveTo(x, y)
  await tl('ripple', x, y)
  await page.mouse.click(x, y)
  await sleep(300)
}

async function click(target) {
  const { x, y } = await centerOf(target)
  await clickAt(x, y)
}

async function byText(text, sel = 'a,button,label') {
  const handle = await page.waitForFunction((text, sel) => {
    // Prefere o texto exato: em espanhol, "Ver" (visualizar) também está em "Ver todos los desafíos".
    const visible = [...document.querySelectorAll(sel)].filter(e => e.offsetParent !== null)
    return visible.find(e => e.textContent.trim() === text) || visible.find(e => e.textContent.trim().includes(text))
  },
  { timeout: 20000 }, text, sel)
  return handle.asElement()
}

const type = (text, delay = 40) => page.keyboard.type(text, { delay })
// Texto longo: digita o começo e "cola" o resto, como faria o autor.
async function typeLong(text, visible = 60) {
  await type(text.slice(0, visible), 28)
  await page.evaluate(t => document.execCommand('insertText', false, t), text.slice(visible))
  await sleep(500)
}

async function quill(index) {
  const editors = await page.$$('.ql-editor')
  await click(editors[index])
}

async function chooseType(label) {
  const sel = await page.$(`select[aria-label="${UI.challengeType}"]`)
  await click(sel)
  const value = await sel.evaluate((s, label) => [...s.options].find(o => o.text === label).value, label)
  await sel.select(value)
  await sleep(500)
}

const scrollToCanvas = async () => {
  const canvas = await page.$('.map-canvas canvas')
  await canvas.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  await sleep(800)
  return canvas.boundingBox()
}
const markPoint = (box, m) => [Math.round(box.x + m.x * box.width), Math.round(box.y + m.y * box.height)]

async function fillStep(i, { first }) {
  const step = GAME.steps[i]
  SPEED = first ? 650 : 380
  const box = await scrollToCanvas()
  await clickAt(...markPoint(box, GAME.marks[i]))
  await page.waitForSelector(`select[aria-label="${UI.challengeType}"]`, { visible: true })
  if (first) await caption(CAP.scene)
  await quill(0)
  await typeLong(step.scene, first ? 70 : 35)
  if (first) await caption(CAP.type)
  await chooseType(UI.multipleChoice)
  await quill(1)
  await typeLong(step.question, first ? 999 : 30)
  const inputs = await page.$$(`input[placeholder="${UI.optionPlaceholder}"]`)
  for (let k = 0; k < step.options.length; k++) {
    await click(inputs[k])
    await type(step.options[k], first ? 45 : 15)
  }
  if (first) await caption(CAP.correct)
  const radios = await page.$$('input[type="radio"][name^="correct-option"]')
  await click(radios[step.correct])
  if (step.feedback) {
    if (first) await caption(CAP.feedback)
    await click('textarea[id^="feedback-"]')
    if (first) await type(step.feedback, 30)
    else await typeLong(step.feedback, 25)
    await sleep(first ? 900 : 300)
  }
  if (first) await caption(CAP.finish)
  await click(await byText(UI.finishEditing, 'button'))
  await sleep(first ? 1500 : 600)
  SPEED = 650
}

const gameButton = text => page.waitForFunction(text =>
  [...document.querySelectorAll('button')].find(b => b.getClientRects().length && b.textContent.trim() === text),
{ timeout: 25000 }, text).then(h => h.asElement())

async function clickOption(text) {
  const h = await page.waitForFunction(t => [...document.querySelectorAll('.tl-opcao')]
    .find(b => b.getClientRects().length && b.textContent.trim().slice(1) === t), { timeout: 15000 }, text)
  await click(h.asElement())
}

// Espera a cena do local n na tela (depois da caminhada ou da reação ao erro).
const waitScene = n => page.waitForFunction(label => {
  const r = document.querySelector('.tl-licao:not(.tl-com-reacao) .tl-rotulo')
  return r && r.textContent === label
}, { timeout: 25000 }, UI.sceneLabel(n))

async function answer(optionText) {
  const radio = await page.waitForFunction(t =>
    [...document.querySelectorAll('input[type="radio"]')].find(r => r.value === t && r.offsetParent), {}, optionText)
  await click(radio.asElement())
  await click(await gameButton('Enviar'))
}

// ------------------------------------------------------------------------------------
await page.goto(BASE, { waitUntil: 'networkidle0' })
await tl('card', `<img src="${LOGO}" alt=""><h1>${CARD.title}</h1><p>${CARD.example}</p>`, true)
await sleep(900)
let part = 1
// Gravador próprio, no lugar de page.screencast(): o do puppeteer arredonda o intervalo entre
// quadros para um número inteiro de quadros do vídeo, e a 60 quadros/s (página animando) esse
// intervalo vira zero. Os trechos com animação (festa, caminhada) ficavam acelerados no vídeo.
// Aqui a fração que sobra é acumulada, e cada quadro dura no vídeo o mesmo que durou na tela.
const FPS = 25
async function record(file) {
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS),
    '-i', 'pipe:0', '-an', '-c:v', 'libvpx-vp9', '-deadline', 'realtime', '-cpu-used', '8', '-crf', '20', '-b:v', '0',
    '-y', file], { stdio: ['pipe', 'ignore', 'inherit'] })
  const closed = new Promise((resolve, reject) => {
    ff.on('error', reject)
    ff.on('close', code => (code === 0 ? resolve() : reject(new Error(`ffmpeg terminou com código ${code}`))))
  })
  let queue = Promise.resolve()
  const write = (buf, n) => {
    for (let i = 0; i < n; i++) {
      queue = queue.then(() => new Promise(resolve => (ff.stdin.write(buf) ? resolve() : ff.stdin.once('drain', resolve))))
    }
  }
  let last = null, lastTime = 0, acc = 0
  const advance = time => { // escreve o último quadro pelo tempo que ele ficou na tela
    acc += (time - lastTime) * FPS
    const n = Math.floor(acc)
    acc -= n
    write(last, n)
    lastTime = time
  }
  const client = await page.createCDPSession()
  client.on('Page.screencastFrame', e => {
    client.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {})
    const time = e.metadata.timestamp ?? Date.now() / 1000
    if (last) advance(time)
    else lastTime = time
    last = Buffer.from(e.data, 'base64')
  })
  await client.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: W, maxHeight: H })
  return {
    async stop() {
      await client.send('Page.stopScreencast').catch(() => {})
      await client.detach().catch(() => {})
      if (last) advance(Date.now() / 1000) // a tela ficou parada até agora
      await queue
      ff.stdin.end()
      await closed
    }
  }
}

let recorder = await record(path.join(OUT, 'parte1.webm'))
async function nextPart() {
  await recorder.stop()
  part++
  recorder = await record(path.join(OUT, `parte${part}.webm`))
}
try {
  await sleep(4200)
  await card('')
  await sleep(700)

  // 1. Página inicial
  await caption(CAP.home)
  const notice = await page.$('#sem-cadastro')
  await sleep(1200)
  await notice.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  await sleep(3300)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  await sleep(1000)
  await caption(CAP.start)
  await click(await byText(UI.online, 'header a'))
  await page.waitForSelector('table')
  await sleep(500)

  // 2. Meus jogos
  await caption(CAP.myGames, 3200)
  await click(await byText(UI.newGame, 'main a'))
  await page.waitForSelector('#titulo')

  // 3. Dados do jogo
  await caption(CAP.title)
  await click('#titulo')
  await type(GAME.title, 45)
  await sleep(400)
  await caption(CAP.author)
  await click('#autor')
  await type(GAME.author, 45)
  await sleep(1200)
  await caption(CAP.intro)
  await quill(0)
  await typeLong(GAME.intro1, 70)
  await page.keyboard.press('Enter')
  await caption(CAP.images)
  const imgButton = (await page.$$('.ql-toolbar .ql-image'))[0]
  const [chooser] = await Promise.all([page.waitForFileChooser(), click(imgButton)])
  await chooser.accept([path.join(ASSETS, 'van-gogh.jpg')])
  await sleep(1500)
  await page.keyboard.press('Enter')
  await type(GAME.intro2, 22)
  await sleep(800)

  await caption(CAP.format)
  await click('.ql-editor img')
  await page.waitForSelector('.ql-media-overlay', { visible: true })
  await sleep(1200)
  await caption(CAP.handle)
  const handle = await centerOf('.ql-media-handle')
  const imgWidth = await page.$eval('.ql-editor img', e => e.getBoundingClientRect().width)
  await dragTo(handle.x, handle.y, handle.x - (imgWidth - 440), handle.y)
  await sleep(1000)
  await caption(CAP.align)
  await click('.ql-media-toolbar [data-action="center"]')
  await sleep(1600)
  await caption(CAP.touch, 3400)
  const lastP = await page.evaluateHandle(() => document.querySelector('.ql-editor').lastElementChild)
  await click(lastP.asElement())
  await sleep(600)

  await caption(CAP.background)
  const file = await page.$('#imagem')
  await click(file)
  await file.uploadFile(path.join(ASSETS, 'noite-estrelada.jpg'))
  await page.waitForSelector(`img[alt="${UI.backgroundAlt}"]`, { visible: true })
  await centerOf(`img[alt="${UI.backgroundAlt}"]`)
  await sleep(1800)
  await caption(CAP.area)
  const area = await page.$('#area')
  await click(area)
  await area.select('9') // Letras e Artes
  await sleep(800)
  await click(await byText(UI.saveAndEditMap))
  await page.waitForSelector('.map-canvas canvas')
  await sleep(1200)

  // 4. Marcas
  await caption(CAP.marks)
  let box = await scrollToCanvas()
  await sleep(1200)
  for (const m of GAME.marks) {
    await clickAt(...markPoint(box, m))
    await sleep(600)
  }
  await caption(CAP.redBorder, 2600)

  // 5. Cenas e desafios
  await caption(CAP.editMode)
  await click('label[for="mode-edit"]')
  await fillStep(0, { first: true })
  await caption(CAP.repeat)
  await sleep(1500)
  await nextPart()
  for (let i = 1; i < GAME.steps.length; i++) {
    await fillStep(i, { first: false })
  }
  await nextPart()
  await scrollToCanvas()
  await caption(CAP.ready, 4500)

  // 6. Visualizar e jogar (motor com trilha)
  await caption(CAP.preview)
  const urlEditor = page.url()
  await click(await byText(UI.preview, 'button'))
  await page.waitForFunction(() => location.pathname.endsWith('preview.html') && document.body)
  await page.evaluate(() => { window.__tl.init(); window.__tl.gameMode() })
  await gameButton(UI.startTrail)
  await caption(CAP.gameIntro)
  await sleep(1600)
  await centerOf('.tl-licenca') // o aviso de licença fica no fim da apresentação
  await sleep(2600)
  await caption(CAP.character)
  await centerOf('.tl-escolha')
  await sleep(1800)
  await click('.tl-escolha-opcao.tl-p-joao')
  await sleep(2200) // o escolhido comemora
  await click(await gameButton(UI.startTrail))
  await sleep(600)
  await caption(CAP.trail, 3600)
  await click('.tl-no.tl-atual')
  await caption(CAP.readScene, 3200)
  await click(await gameButton(UI.continue))
  await caption(CAP.answer)
  await sleep(1200)
  await clickOption(GAME.steps[0].options[GAME.steps[0].correct])
  await click(await gameButton(UI.check))
  await caption(CAP.right, 2600)
  await caption(CAP.walk)

  await waitScene(2)
  await sleep(1400)
  await caption('')
  await click(await gameButton(UI.continue))
  await clickOption(GAME.steps[1].options[GAME.steps[1].correct])
  await click(await gameButton(UI.check))

  await waitScene(3)
  await sleep(900)
  await click(await gameButton(UI.continue))
  await caption(CAP.wrongQ)
  await clickOption(GAME.steps[2].options[0]) // resposta errada, de propósito
  await click(await gameButton(UI.check))
  await caption(CAP.sad, 2900)
  await page.waitForFunction(label => {
    const r = document.querySelector('.tl-licao:not(.tl-com-reacao) .tl-rotulo')
    return r && r.textContent === label
  }, { timeout: 25000 }, UI.feedbackLabel(3))
  await caption(CAP.showFeedback, 4200)
  await click(await gameButton(UI.reviewScene))
  await waitScene(3)
  await caption(CAP.sceneAgain, 3600)
  await caption('')
  await click(await gameButton(UI.continue))
  await clickOption(GAME.steps[2].options[GAME.steps[2].correct])
  await click(await gameButton(UI.check))

  await waitScene(4)
  await sleep(900)
  await click(await gameButton(UI.continue))
  await clickOption(GAME.steps[3].options[GAME.steps[3].correct])
  await click(await gameButton(UI.check))
  await gameButton(UI.playAgain)
  await caption(CAP.score, 5000)

  // 7. Salvar e exportar
  await caption('')
  await page.evaluate(() => document.documentElement.classList.remove('tl-game'))
  await page.goto(urlEditor, { waitUntil: 'networkidle0' })
  await page.waitForSelector('.map-canvas canvas')
  await page.evaluate(() => window.__tl.init())
  await sleep(500)
  const exportBtn = await byText(UI.exportGame, 'button')
  await centerOf(exportBtn)
  await caption(CAP.saveFile)
  await click(await byText(UI.saveFile, 'button'))
  await sleep(2800)
  await caption(CAP.exportGame)
  await click(exportBtn)
  await sleep(3000)
  // a ferramenta mostra o lembrete da Nota máxima 100 ao exportar (o jogo envia a nota de 0 a 100)
  await caption(CAP.moodleGrade, 5500)
  await caption('')
  await card(`<img src="${LOGO}" alt=""><h1>${CARD.end}</h1><p>${CARD.endText}</p><div class="url">talesludos.bcc.unifal-mg.edu.br</div>`, 5500)
} finally {
  await recorder.stop()
  await browser.close()
}
