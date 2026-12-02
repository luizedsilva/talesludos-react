// Jogo de exemplo do Tales Ludos: "Noite estrelada de Van Gogh", de Luiz Eduardo da Silva.
//
// Diferente de um jogo exportado (que tem um idioma fixo), o exemplo da página principal
// acompanha o idioma escolhido no site. Os textos ficam em TEXTOS, um bloco por idioma, e
// o idioma vem de ?lang= no endereço (posto pelo botão da página principal), senão da
// escolha gravada pelo site em localStorage ('talesludos-idioma'), senão da língua do
// navegador, senão português; é o mesmo critério do site (src/i18n/index.jsx).
// Os desafios valem para todos os idiomas: só os textos mudam.
(function () {
  var IDIOMAS = ['pt', 'en', 'es', 'fr'];
  var NBSP = ' ';

  var TEXTOS = {
    pt: {
      title: 'Noite estrelada de Van Gogh',
      introduce: '<h1>Van Gogh</h1><p><br></p><blockquote>Considerado um dos artistas mais influentes da história da arte, <strong>Vincent Willem van Gogh</strong> foi um pintor pós-impressionista holandês nascido em 30 de março de 1853. Talentoso e genial, Vincent enfrentou diversos problemas de saúde e solidão e, apesar de não ter tido reconhecimento em vida, foi na arte que encontrou o amor que tanto procurava.</blockquote><p><br></p><p><img src="media/van-gogh.jpg" alt="Vincent van Gogh" width="479" style="display: block; margin: 0px auto;"></p><p><br></p><p>Vamos aprender um pouco sobre uma das principais obras deste importante artista, denominada: "Noite Estrelada".</p>',
      scenes: [
        '<p>A Noite Estrelada é uma pintura de Vincent van Gogh de 1889. A obra retrata a vista da janela de um quarto do hospício de Saint-Rémy-de-Provence, pouco antes do nascer do sol, com a adição de um vilarejo idealizado pelo artista. A tela faz parte da coleção permanente do Museu de Arte Moderna de Nova Iorque desde 1941. É considerada uma das mais famosas pinturas de Van Gogh e uma das mais icônicas da arte ocidental.</p>',
        '<p>Van Gogh pintou a vista da janela em diferentes períodos do dia, sob várias condições, como na alvorada, anoitecer, dias ensolarados, nublados, ventosos e num dia chuvoso. O elemento pictórico em comum a todas essas pinturas e desenhos é a linha diagonal que representa as baixas colinas dos Alpilles.</p>',
        '<p>A Noite Estrelada é a única noturna da série de obras da vista do quarto do hospício. Pesquisadores concluíram que a "estrela" mais brilhante da pintura, logo à direita do cipreste, é Vênus, o segundo planeta do Sistema Solar.</p>',
        '<p>A lua foi uma estilização, pois registros astronômicos indicam que o astro estivera minguante giboso quando Van Gogh produziu a tela. O único elemento definitivamente fora do alcance daquela vista é o vilarejo, que teve por base um rascunho feito a partir de uma encosta acima de Saint-Rémy.</p>'
      ],
      challenges: [
        {
          content: '<p>A pintura retrata a vista da janela do hospício de Saint-Rémy-de-Provence?</p>',
          feedback: 'Preste atenção no texto que conta um pouco a história do Van Gogh'
        },
        {
          content: '<p>Van Gogh pintou o quadro durante vários períodos do dia e sob diferentes condições climáticas?</p>',
          options: ['Não', 'Sim']
        },
        {
          content: '<p>É possível afirmarmos que essa não é a única pintura que retrata a noite da série de pinturas de Van Gogh feitas da janela do hospício?</p>',
          options: ['Sim', 'Não']
        },
        {
          content: '<p>A representação da Lua feita por Van Gogh se trata de uma estilização por parte do pintor?</p>',
          options: ['Sim, porque ela era minguante no momento da pintura.', 'Não. Ela era, de fato, uma lua cheia.']
        }
      ]
    },

    en: {
      title: 'Van Gogh’s Starry Night',
      introduce: '<h1>Van Gogh</h1><p><br></p><blockquote>Considered one of the most influential artists in the history of art, <strong>Vincent Willem van Gogh</strong> was a Dutch post-impressionist painter born on 30 March 1853. Talented and brilliant, Vincent struggled with poor health and loneliness and, although he was not recognized during his lifetime, it was in art that he found the love he had always been looking for.</blockquote><p><br></p><p><img src="media/van-gogh.jpg" alt="Vincent van Gogh" width="479" style="display: block; margin: 0px auto;"></p><p><br></p><p>Let’s learn a little about one of the main works of this important artist: "The Starry Night".</p>',
      scenes: [
        '<p>The Starry Night is an 1889 painting by Vincent van Gogh. It depicts the view from the window of a room in the asylum of Saint-Rémy-de-Provence, just before sunrise, with the addition of a village imagined by the artist. The canvas has been part of the permanent collection of the Museum of Modern Art in New York since 1941. It is considered one of Van Gogh’s most famous paintings and one of the most iconic works of Western art.</p>',
        '<p>Van Gogh painted the view from the window at different times of day and under various conditions: at dawn, at dusk, on sunny, cloudy and windy days, and on a rainy day. The pictorial element shared by all these paintings and drawings is the diagonal line representing the low hills of the Alpilles.</p>',
        '<p>The Starry Night is the only night scene in the series of works showing the view from the asylum room. Researchers have concluded that the brightest "star" in the painting, just to the right of the cypress, is Venus, the second planet of the Solar System.</p>',
        '<p>The moon was stylized: astronomical records show that it was a waning gibbous moon when Van Gogh painted the canvas. The only element definitely outside that view is the village, which was based on a sketch made from a hillside above Saint-Rémy.</p>'
      ],
      challenges: [
        {
          content: '<p>Does the painting depict the view from the window of the asylum of Saint-Rémy-de-Provence?</p>',
          feedback: 'Pay attention to the text that tells a little of Van Gogh’s story'
        },
        {
          content: '<p>Did Van Gogh paint the view at various times of day and under different weather conditions?</p>',
          options: ['No', 'Yes']
        },
        {
          content: '<p>Can we say that this is not the only night painting in the series Van Gogh made from the asylum window?</p>',
          options: ['Yes', 'No']
        },
        {
          content: '<p>Is Van Gogh’s depiction of the Moon a stylization by the painter?</p>',
          options: ['Yes, because it was waning when he painted it.', 'No. It really was a full moon.']
        }
      ]
    },

    es: {
      title: 'La noche estrellada de Van Gogh',
      introduce: '<h1>Van Gogh</h1><p><br></p><blockquote>Considerado uno de los artistas más influyentes de la historia del arte, <strong>Vincent Willem van Gogh</strong> fue un pintor postimpresionista neerlandés nacido el 30 de marzo de 1853. Talentoso y genial, Vincent sufrió diversos problemas de salud y de soledad y, aunque no fue reconocido en vida, fue en el arte donde encontró el amor que tanto buscaba.</blockquote><p><br></p><p><img src="media/van-gogh.jpg" alt="Vincent van Gogh" width="479" style="display: block; margin: 0px auto;"></p><p><br></p><p>Vamos a aprender un poco sobre una de las principales obras de este importante artista: "La noche estrellada".</p>',
      scenes: [
        '<p>La noche estrellada es una pintura de Vincent van Gogh de 1889. La obra retrata la vista desde la ventana de una habitación del sanatorio de Saint-Rémy-de-Provence, poco antes del amanecer, con el añadido de un pueblo imaginado por el artista. El lienzo forma parte de la colección permanente del Museo de Arte Moderno de Nueva York desde 1941. Se considera una de las pinturas más famosas de Van Gogh y una de las más icónicas del arte occidental.</p>',
        '<p>Van Gogh pintó la vista desde la ventana en distintos momentos del día y en diversas condiciones: al amanecer, al anochecer, en días soleados, nublados y ventosos, y en un día de lluvia. El elemento pictórico común a todas estas pinturas y dibujos es la línea diagonal que representa las bajas colinas de los Alpilles.</p>',
        '<p>La noche estrellada es la única escena nocturna de la serie de obras con la vista desde la habitación del sanatorio. Los investigadores concluyeron que la "estrella" más brillante de la pintura, justo a la derecha del ciprés, es Venus, el segundo planeta del sistema solar.</p>',
        '<p>La luna fue una estilización, pues los registros astronómicos indican que estaba en fase menguante gibosa cuando Van Gogh pintó el lienzo. El único elemento que sin duda quedaba fuera de aquella vista es el pueblo, que se basó en un boceto hecho desde una ladera por encima de Saint-Rémy.</p>'
      ],
      challenges: [
        {
          content: '<p>¿La pintura retrata la vista desde la ventana del sanatorio de Saint-Rémy-de-Provence?</p>',
          feedback: 'Presta atención al texto que cuenta un poco la historia de Van Gogh'
        },
        {
          content: '<p>¿Van Gogh pintó la vista en varios momentos del día y en diferentes condiciones climáticas?</p>',
          options: ['No', 'Sí']
        },
        {
          content: '<p>¿Podemos afirmar que esta no es la única pintura nocturna de la serie que Van Gogh hizo desde la ventana del sanatorio?</p>',
          options: ['Sí', 'No']
        },
        {
          content: '<p>¿La representación de la Luna hecha por Van Gogh es una estilización del pintor?</p>',
          options: ['Sí, porque estaba menguante cuando la pintó.', 'No. Era, de hecho, una luna llena.']
        }
      ]
    },

    fr: {
      title: 'La Nuit étoilée de Van Gogh',
      introduce: '<h1>Van Gogh</h1><p><br></p><blockquote>Considéré comme l’un des artistes les plus influents de l’histoire de l’art, <strong>Vincent Willem van Gogh</strong> est un peintre postimpressionniste néerlandais né le 30 mars 1853. Talentueux et génial, Vincent a souffert de problèmes de santé et de solitude et, bien qu’il n’ait pas été reconnu de son vivant, c’est dans l’art qu’il a trouvé l’amour qu’il cherchait tant.</blockquote><p><br></p><p><img src="media/van-gogh.jpg" alt="Vincent van Gogh" width="479" style="display: block; margin: 0px auto;"></p><p><br></p><p>Découvrons un peu l’une des œuvres majeures de cet artiste important' + NBSP + ': «' + NBSP + 'La Nuit étoilée' + NBSP + '».</p>',
      scenes: [
        '<p>La Nuit étoilée est un tableau de Vincent van Gogh peint en 1889. L’œuvre représente la vue depuis la fenêtre d’une chambre de l’asile de Saint-Rémy-de-Provence, peu avant le lever du soleil, avec l’ajout d’un village imaginé par l’artiste. La toile fait partie de la collection permanente du Museum of Modern Art de New York depuis 1941. Elle est considérée comme l’un des tableaux les plus célèbres de Van Gogh et l’une des œuvres les plus emblématiques de l’art occidental.</p>',
        '<p>Van Gogh a peint la vue depuis la fenêtre à différents moments de la journée et dans des conditions variées' + NBSP + ': à l’aube, au crépuscule, par temps ensoleillé, nuageux ou venteux, et un jour de pluie. L’élément pictural commun à tous ces tableaux et dessins est la ligne diagonale qui représente les basses collines des Alpilles.</p>',
        '<p>La Nuit étoilée est la seule scène nocturne de la série d’œuvres montrant la vue depuis la chambre de l’asile. Des chercheurs ont conclu que «' + NBSP + 'l’étoile' + NBSP + '» la plus brillante du tableau, juste à droite du cyprès, est Vénus, la deuxième planète du système solaire.</p>',
        '<p>La lune est une stylisation' + NBSP + ': les relevés astronomiques indiquent qu’elle était gibbeuse décroissante lorsque Van Gogh a peint la toile. Le seul élément qui était certainement hors de cette vue est le village, inspiré d’une esquisse faite depuis une colline au-dessus de Saint-Rémy.</p>'
      ],
      challenges: [
        {
          content: '<p>Le tableau représente-t-il la vue depuis la fenêtre de l’asile de Saint-Rémy-de-Provence' + NBSP + '?</p>',
          feedback: 'Fais attention au texte qui raconte un peu l’histoire de Van Gogh'
        },
        {
          content: '<p>Van Gogh a-t-il peint la vue à plusieurs moments de la journée et dans des conditions météorologiques différentes' + NBSP + '?</p>',
          options: ['Non', 'Oui']
        },
        {
          content: '<p>Peut-on affirmer que ce n’est pas le seul tableau nocturne de la série que Van Gogh a peinte depuis la fenêtre de l’asile' + NBSP + '?</p>',
          options: ['Oui', 'Non']
        },
        {
          content: '<p>La représentation de la Lune par Van Gogh est-elle une stylisation du peintre' + NBSP + '?</p>',
          options: ['Oui, car elle était décroissante au moment où il l’a peinte.', 'Non. C’était vraiment une pleine lune.']
        }
      ]
    }
  };

  function valido(v) {
    return IDIOMAS.indexOf(v) >= 0;
  }

  function escolherIdioma() {
    var m = /[?&]lang=([a-z]{2})/.exec(window.location.search);
    if (m && valido(m[1])) return m[1];
    try {
      var gravado = window.localStorage.getItem('talesludos-idioma');
      if (valido(gravado)) return gravado;
    } catch (e) { /* sem acesso ao localStorage */ }
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < prefs.length; i++) {
      var codigo = String(prefs[i] || '').slice(0, 2).toLowerCase();
      if (valido(codigo)) return codigo;
    }
    return 'pt';
  }

  var idioma = escolherIdioma();
  var tx = TEXTOS[idioma];
  var vazio = [{ text: '', associated: '' }];

  window.game = {
    idioma: idioma,
    title: tx.title,
    author: 'Luiz Eduardo da Silva',
    introduce: tx.introduce,
    marks: {
      coords: [
        { id: 1, x: 0.07, y: 0.6693963841368584 },
        { id: 2, x: 0.22555555555555556, y: 0.21060944790046657 },
        { id: 3, x: 0.3711111111111111, y: 0.6336265552099534 },
        { id: 4, x: 0.86, y: 0.24793448678071542 }
      ],
      nextMark: 5
    },
    links: [
      { i: 0, j: 1, removed: false },
      { i: 1, j: 2, removed: false },
      { i: 2, j: 3, removed: false }
    ],
    scenes: tx.scenes.map(function (content, i) {
      return { id: i + 1, content: content };
    }),
    challenges: [
      // 1: verdadeiro ou falso (verdadeiro)
      { id: 1, type: 1, correct: true, options: [{ text: '' }, { text: '' }], correctOptionIndex: -1, answer: '', associations: vazio },
      // 2 a 4: múltipla escolha (índice da opção certa)
      { id: 2, type: 2, correct: false, correctOptionIndex: 1, answer: '', associations: vazio },
      { id: 3, type: 2, correct: false, correctOptionIndex: 1, answer: '', associations: vazio },
      { id: 4, type: 2, correct: false, correctOptionIndex: 0, answer: '', associations: vazio }
    ].map(function (c, i) {
      var t = tx.challenges[i];
      c.content = t.content;
      c.feedback = t.feedback || '';
      if (t.options) c.options = t.options.map(function (text) { return { text: text }; });
      return c;
    })
  };
})();
