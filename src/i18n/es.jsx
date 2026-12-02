// Textos en español. Mismas claves que pt.jsx.
import Icon from '../components/Icon'

const BASE = import.meta.env.BASE_URL
const gif = name => `${BASE}images/instructions/${name}`

export default {
  meta: {
    description: 'Tales Ludos: crea juegos educativos a partir de un mapa, directamente en el navegador y sin registro.'
  },
  language: { label: 'Idioma' },

  common: {
    notFound: 'Juego no encontrado en este navegador',
    cancel: 'Cancelar',
    no: 'No',
    yesDelete: 'Sí, eliminar',
    exportedMoodle: 'Juego exportado. En Moodle, deja la Calificación máxima de la actividad SCORM en 100: el juego envía la nota de 0 a 100.',
    instructions: 'Instrucciones',
    back: 'Volver',
    delete: 'Eliminar'
  },

  header: { home: 'Página de inicio', myGames: 'Mis juegos', newGame: 'Nuevo juego' },

  notFound: {
    title: 'Página no encontrada',
    text: 'Este camino no lleva a ningún lugar del mapa. ¿Qué tal volver al inicio?',
    home: 'Página de inicio',
    myGames: 'Mis juegos'
  },

  home: {
    nav: {
      homeAria: 'Tales Ludos, página de inicio',
      howItWorks: 'Cómo funciona',
      noSignup: 'Sin registro',
      manual: 'Manual',
      about: 'Acerca de',
      name: 'El nombre',
      cite: 'Cómo citar',
      online: 'TalesLudos online'
    },
    hero: {
      badge: 'Nueva versión, 100 % en el navegador',
      title: <>Crea juegos educativos <em>a partir de un mapa</em></>,
      lead:
        'Elige una imagen, marca los lugares del recorrido y, en cada uno, presenta un contenido y un desafío. ' +
        'Sin instalar nada y sin crear una cuenta.',
      example: 'Juego de ejemplo'
    },
    noSignup: {
      title: 'No hace falta crear una cuenta',
      text: (
        <>
          En esta nueva versión, Tales Ludos funciona por completo en tu navegador, como eXeLearning online.
          <strong> Los juegos se guardan localmente</strong>, en el propio navegador de tu ordenador: no se envía
          nada a un servidor y, por eso, no hay registro, inicio de sesión ni contraseña.
        </>
      ),
      note: (
        <>
          Si se borran los datos del navegador, también se borran los juegos guardados en él. Usa <em>Guardar
          proyecto en archivo</em> para descargar un <code>.tlud</code> como copia de seguridad o para continuar en
          otro ordenador.
        </>
      )
    },
    how: {
      eyebrow: 'Paso a paso',
      title: 'Cómo funciona',
      lead: 'Cuatro pasos separan una imagen de un juego listo para el aula.',
      steps: [
        { title: 'Elige el escenario', text: 'Define el título, la presentación y una imagen de fondo: un mapa, un plano, un paisaje.' },
        { title: 'Marca los lugares', text: 'Haz clic en la imagen para trazar el recorrido del juego, lugar por lugar.' },
        { title: 'Crea escenas y desafíos', text: 'En cada lugar, presenta un contenido y propón un desafío al jugador.' },
        { title: 'Exporta y comparte', text: 'Descarga el juego listo y publícalo en cualquier sitio web o en Moodle (SCORM).' }
      ]
    },
    characters: {
      eyebrow: 'Personajes',
      title: 'Conoce a Cacá, Bibi, João y Léo',
      text:
        'Antes de empezar el sendero, el jugador elige quién lo acompañará. El personaje elegido recorre el mapa ' +
        'lugar por lugar, celebra cada acierto y se pone triste cuando la respuesta no es correcta.',
      posesLabel: 'Pose de los personajes',
      poses: { idle: 'Espera', walk: 'Camina', alegre: 'Celebra', triste: 'Se pone triste' }
    },
    video: {
      eyebrow: 'Tutorial',
      title: 'Mira cómo crear un juego',
      lead:
        'La construcción del juego “La noche estrellada de Van Gogh”: marcar los lugares en la pintura, crear ' +
        'escenas y desafíos, jugar el sendero y exportar.',
      file: 'como-criar-um-jogo-es',
      languageNote: '',
      aria: 'Tutorial: cómo crear un juego en Tales Ludos',
      fallback: 'Tu navegador no puede reproducir vídeos.',
      download: 'Descarga el vídeo'
    },
    manual: {
      title: 'Manual de Tales Ludos',
      text: (
        <>
          ¿Quieres ir más allá del vídeo? El libro <em>Manual Tales Ludos</em> (en portugués), publicado por Pimenta
          Cultural, presenta la herramienta y guía paso a paso la creación de juegos educativos.
        </>
      ),
      button: 'Ver el libro'
    },
    features: {
      eyebrow: 'Recursos',
      title: 'Por qué usarlo',
      lead: 'Hecho para docentes: fácil de aprender y libre para usar.',
      items: [
        { title: 'Sin registro', text: 'Ábrelo y empieza a crear. No hay inicio de sesión, contraseña ni cuenta.' },
        { title: 'Guardado en tu ordenador', text: 'Los juegos quedan en el navegador y pueden guardarse en un archivo .tlud.' },
        { title: 'Nota en Moodle', text: 'El juego exportado es un paquete SCORM 1.2 que envía la nota del alumno al aula virtual.' },
        { title: 'Funciona en todas partes', text: 'HTML5 y JavaScript: ordenadores, tabletas y teléfonos.' },
        { title: 'Sendero con vidas', text: 'Los lugares forman un sendero: acierta el desafío para avanzar, sin perder todas las vidas.' },
        { title: 'Gratuito y abierto', text: 'Desarrollado en la UNIFAL-MG, con el código disponible en GitHub.' }
      ]
    },
    about: {
      eyebrow: 'Acerca de',
      title: 'Un proyecto de la UNIFAL-MG',
      text:
        'Tales Ludos es una herramienta en línea fácil de aprender para construir juegos basados en escenarios, ' +
        'lugares, personajes, animaciones e interacciones. Forma parte de un grupo de proyectos de la UNIFAL-MG que ' +
        'difunde metodologías activas en la creación y el intercambio de materiales para todas las modalidades y ' +
        'niveles de enseñanza.',
      values: [
        { title: 'Colaboración', text: 'Nacido en un espacio universitario, el proyecto es colaborativo dentro y fuera de él.' },
        { title: 'Acogedor', text: 'Quiere acercarse a las personas, con una identidad visual atractiva.' },
        { title: 'Difusión', text: 'Crea, registra y valora materiales y, sobre todo, difunde conocimiento.' },
        { title: 'Accesible', text: 'Es gratuito: más colaboración y más conocimiento compartido.' }
      ]
    },
    name: {
      eyebrow: 'El nombre',
      title: <><em lang="la">Tales ludos</em>: “juegos así”</>,
      text: (
        <>
          En latín, <em lang="la">tales ludos</em> quiere decir “tales juegos” o “juegos así”, es decir, juegos de
          este tipo. <em lang="la">Tales</em> es el plural de <em lang="la">talis</em>, “tal” o “de tal
          naturaleza”. <em lang="la">Ludos</em> es el plural de <em lang="la">ludus</em> en caso acusativo, la forma
          usada para el objeto de un verbo. Una frase como <em lang="la">tales ludos amo</em> significa “amo juegos
          así”.
        </>
      ),
      sub: 'Significados que refuerzan el nombre',
      items: [
        {
          title: 'Ludus: escuela y entrenamiento',
          text: (
            <>
              <em lang="la">Ludus</em> también significa escuela y entrenamiento. El <em lang="la">ludus
              litterarius</em> era la escuela de las primeras letras; el <em lang="la">ludus gladiatorius</em>, el
              lugar donde entrenaban los gladiadores.
            </>
          )
        },
        {
          title: 'Tali: los dados romanos',
          text: (
            <>
              <em lang="la">Tales</em> recuerda a <em lang="la">tali</em>, los huesecillos de astrágalo que los
              romanos usaban como dados. Jugar con ellos era <em lang="la">talis ludere</em>. El parecido no viene de
              la gramática, pero une el nombre a la tradición del juego.
            </>
          )
        },
        {
          title: 'Tales: historias',
          text: (
            <>
              En inglés, <em lang="en">tales</em> son historias. Para quien lee en inglés, el nombre sugiere
              “historias jugables”, lo que encaja con el papel de la narrativa en el círculo mágico de Huizinga.
            </>
          )
        }
      ]
    },
    contact: {
      title: 'Idea original y contacto',
      text: <>Proyecto ideado por el <strong>Prof. Luiz Eduardo da Silva</strong>.</>
    },
    cite: {
      title: 'Cómo citar',
      copy: 'Copiar referencia',
      copied: '¡Copiado!',
      copiedSr: 'Referencia copiada.'
    },
    history: {
      title: 'Historia',
      items: [
        {
          title: 'Primera versión',
          text:
            'En la versión inicial, pensamos en definir el juego en una sola pantalla. A la izquierda estaban las ' +
            'opciones para incluir escenas y desafíos y a la derecha la herramienta para dibujar el recorrido del ' +
            'juego. Por cada escena creada, se añadía la marca correspondiente en el área de dibujo, y para cada ' +
            'escena el autor también podía definir los desafíos. Esta versión fue desarrollada por los estudiantes ' +
            'becarios de Ciencias de la Computación Henrique dos Santos Wisniewski, Filipe Parisoto Ribeiro, Denner ' +
            'Azevedo Rocha y Henrique Alves de Oliveira, con la supervisión del analista Luis Philipe Garroni ' +
            'Andrade y la coordinación del funcionario Marcos de Abreu Nery y de los profesores Luiz Eduardo da ' +
            'Silva y Gabriel Gerber Hornink.'
        },
        {
          title: 'Segunda versión',
          text:
            'En esta versión, el autor se registraba en la plataforma para construir sus juegos, que se guardaban en ' +
            'un servidor. En la pantalla de creación o edición, el usuario indicaba el título, una descripción y la ' +
            'imagen de fondo del juego. En el paso siguiente, el autor incluía la dinámica del juego, es decir, ' +
            'marcaba lugares en la imagen de fondo y definía la secuencia didáctica de contenidos y actividades de ' +
            'ese recorrido.'
        },
        {
          title: 'Versión actual (React)',
          text:
            'Ahora la herramienta funciona por completo en el navegador, sin registro. Los juegos se guardan en el ' +
            'propio navegador y pueden guardarse en un archivo para seguir editándolos después. El resultado final es ' +
            'un archivo .zip con la imagen y la dinámica del juego: basta con descomprimirlo y abrir "index.html". ' +
            'El juego también puede integrarse en Moodle y en otras plataformas que aceptan objetos de aprendizaje ' +
            'en formato SCORM.'
        }
      ]
    },
    cta: {
      title: '¿Listo para crear tu juego?',
      text: 'Es gratuito, sin registro y directamente en el navegador.'
    },
    support: 'Apoyo',
    builtWith: 'Desarrollado con',
    footer: {
      text: 'Un proyecto de la UNIFAL-MG ideado por el Prof. Luiz Eduardo da Silva · gratuito y de código abierto',
      contact: 'Contacto',
      manual: 'Manual (libro)',
      cite: 'Cómo citar',
      source: 'Código fuente',
      license: ({ url }) => <>Tales Ludos y los juegos creados con él están bajo la licencia <a href={url} rel="license">CC BY-NC-SA 4.0</a>.</>
    }
  },

  list: {
    title: 'Mis juegos',
    newGame: 'Nuevo juego',
    openProject: 'Abrir proyecto',
    storedInfo: ({ ext }) => (
      <>
        Los juegos se guardan en este navegador. Usa <Icon name="save" /> para guardar el proyecto en un archivo{' '}
        <code>{ext}</code> (copia de seguridad o para continuar en otro ordenador) y{' '}
        <Icon name="file-earmark-zip" /> para exportar el juego listo para publicar.
      </>
    ),
    colTitle: 'Título',
    colUpdated: 'Modificado el',
    colOptions: 'Opciones',
    loading: 'cargando...',
    empty: 'Todavía no hay juegos. Crea un juego nuevo o abre un archivo de proyecto.',
    editData: 'Editar datos',
    editMap: 'Editar mapa y desafíos',
    details: 'Detalles',
    preview: 'Ver el juego',
    saveFile: 'Guardar proyecto en archivo',
    export: 'Exportar juego (.zip)',
    listError: 'Error al listar los juegos',
    opened: '"{title}" abierto',
    openError: 'Error al abrir el proyecto',
    copySuffix: '(copia)',
    exporting: 'Generando el paquete del juego...',
    exportError: 'Error al exportar',
    previewError: 'Error al abrir la vista previa',
    saveFileError: 'Error al guardar el archivo',
    conflictTitle: 'El juego ya existe',
    openAsCopy: 'Abrir como copia',
    replace: 'Reemplazar',
    conflictText: ({ title }) => (
      <>
        El juego <b>{title}</b> ya está en este navegador. ¿Quieres reemplazarlo por la versión del archivo o abrir
        el archivo como una copia?
      </>
    )
  },

  listInstructions: {
    title: 'Lista de juegos',
    intro: 'Esta pantalla muestra los juegos guardados en este navegador. Las opciones son:',
    items: {
      editData: ['Editar datos', 'Cambia el título, la descripción, el área y la imagen de fondo del juego.'],
      editMap: ['Editar mapa', 'Marca los lugares en la imagen y define las escenas y los desafíos del recorrido.'],
      details: ['Detalles', 'Muestra los datos del juego y permite eliminarlo de este navegador.'],
      preview: ['Ver', 'Abre el juego en una nueva pestaña del navegador, para probarlo como lo verá el alumno.'],
      save: ['Guardar proyecto',
        <>Descarga un archivo <code>.tlud</code> con todo el proyecto. Úsalo como copia de seguridad o para seguir
          editando en otro ordenador, con el botón <b>Abrir proyecto</b>.</>],
      export: ['Exportar juego',
        <>Descarga un <code>.zip</code> con el juego listo. Descomprímelo y abre <code>index.html</code>,
          publícalo en un sitio web o súbelo a Moodle como paquete SCORM. En Moodle, deja la <b>Calificación
          máxima</b> de la actividad en <b>100</b>: el juego envía la nota de 0 a 100.</>]
    }
  },

  details: {
    imageAlt: 'Imagen del juego',
    area: 'Área: {area}',
    author: 'Autor(es): {author}',
    deleteError: 'Error al eliminar el juego',
    deleteTitle: 'Eliminar juego',
    deleteText: ({ title }) => (
      <>
        ¿Seguro que quieres eliminar el juego <b>{title}</b>? Si no guardaste el proyecto en un archivo, se perderá.
      </>
    )
  },

  form: {
    newTitle: 'Nuevo juego',
    editTitle: 'Editar juego',
    imageRequired: 'Es obligatorio elegir una IMAGEN',
    saveError: 'Error al guardar el juego',
    titleLabel: 'Título:',
    titlePlaceholder: 'Escribe el título',
    titleHelp: 'Escribe un título para el juego',
    authorLabel: 'Autor(es):',
    authorPlaceholder: 'Nombre de quien creó el juego',
    authorHelp: 'Opcional. Aparece en el aviso de licencia del juego (CC BY-NC-SA 4.0), que reconoce a quien lo creó.',
    descriptionLabel: 'Descripción:',
    descriptionHelp: 'Escribe una presentación del juego',
    imageLabel: 'Imagen',
    imageHelp: 'Elige la imagen de fondo del juego',
    imageCurrent: ' (actual: {name})',
    imageAlt: 'Imagen de fondo',
    areaLabel: 'Área:',
    areaChoose: 'Elige el área',
    areaHelp: 'Elige el área de conocimiento relacionada con el juego',
    submit: 'Guardar y editar el mapa'
  },

  areas: {
    1: 'Ciencias Exactas y de la Tierra',
    2: 'Ciencias Biológicas',
    3: 'Ingeniería/Tecnología',
    4: 'Ciencias de la Salud',
    5: 'Ciencias Agrarias',
    6: 'Ciencias Sociales',
    7: 'Humanidades',
    8: 'Lingüística',
    9: 'Letras y Artes'
  },

  map: {
    noImage: 'El juego no tiene imagen de fondo. Elige una en Editar datos.',
    intro: (
      <>
        Con la imagen de fondo elegida, define la dinámica del juego. Haz clic en <strong>Instrucciones</strong> para
        ver una explicación detallada de cada opción del menú de abajo.
      </>
    ),
    modeAdd: 'Añadir marca',
    modeEdit: 'Editar la escena y el desafío de una marca',
    modeMove: 'Mover marca',
    showAll: 'Ver todos los desafíos',
    hintAdd: 'Haz clic en la imagen para añadir marcas; arrastra una marca para moverla.',
    hintEdit: 'Haz clic en una marca para editar la escena y el desafío.',
    hintMove: 'Toca la marca y después la nueva posición.',
    legendAria: 'Leyenda del sendero',
    legendReady: 'Lugar listo',
    legendMissing: 'Sin desafío',
    legendSelected: 'Seleccionado',
    legendNote: 'El jugador recorre el sendero en el orden de los números.',
    missing: 'Las marcas con borde rojo aún no tienen desafío: {list}.',
    start: 'Inicio',
    end: 'Fin',
    stepDone: 'Etapa {n} terminada',
    noMarks: 'El juego todavía no tiene ninguna marca en el mapa',
    missingWarn: 'Marcas sin desafío: {list}',
    saved: 'Guardado correctamente',
    saveError: 'Error al guardar',
    previewError: 'Error al abrir la vista previa',
    saveFileError: 'Error al guardar el archivo',
    exportError: 'Error al exportar',
    stepCard: 'Escena y desafío {n}',
    noChallenge: 'sin desafío',
    moveUp: 'Subir',
    moveDown: 'Bajar',
    save: 'Guardar',
    preview: 'Ver',
    saveFile: 'Guardar proyecto en archivo',
    export: 'Exportar juego (.zip)',
    backToList: 'Volver a la lista',
    savedAt: 'Guardado a las {time}',
    deleteTitle: 'Eliminar marca',
    deleteText: '¿Eliminar la marca {n} junto con su escena y su desafío? Las marcas siguientes se renumerarán.'
  },

  step: {
    sceneTitle: 'Descripción de la escena {n}',
    challengeTitle: 'Desafío {n}',
    typeAria: 'Tipo de desafío',
    chooseType: 'Elige el tipo de pregunta',
    trueLabel: 'Marca si la afirmación es correcta',
    correctOption: 'Opción correcta',
    optionPlaceholder: 'Escribe la opción aquí',
    removeOption: 'Quitar opción',
    addOption: 'Añadir opción',
    markCorrect: 'Marca la opción correcta.',
    gapHelp: (
      <>
        Para crear un campo para rellenar el hueco, pon la palabra entre signos de dólar ($).{' '}
        <strong>Por ejemplo:</strong> El $cielo$ es azul. El jugador deberá rellenar el campo con la palabra “cielo”.
      </>
    ),
    item: 'Elemento',
    associated: 'Elemento asociado',
    removeAssociation: 'Quitar asociación',
    addAssociation: 'Añadir asociación',
    answer: 'Respuesta',
    answerPlaceholder: 'Escribe la respuesta aquí',
    feedbackLabel: 'Retroalimentación para respuesta incorrecta',
    optional: '(opcional)',
    feedbackPlaceholder: 'Escribe una orientación para el jugador que se equivoque',
    feedbackHelp: 'Si se rellena, se muestra al jugador cuando se equivoca, antes de volver a ver la escena.',
    fixBefore: 'Corrige antes de terminar: {list}.',
    finish: 'Terminar edición',
    deleteMark: 'Eliminar marca'
  },

  challengeTypes: {
    1: 'Verdadero o falso',
    2: 'Opción múltiple',
    3: 'Rellenar huecos',
    4: 'Asociación',
    5: 'Respuesta corta'
  },

  validation: {
    sceneEmpty: 'la escena no puede estar vacía',
    challengeEmpty: 'el desafío no puede estar vacío',
    typeMissing: 'no se ha elegido el tipo de desafío',
    twoOptions: 'se necesitan al menos dos opciones',
    optionsFilled: 'todas las opciones deben estar rellenas',
    correctMissing: 'no se ha marcado la opción correcta',
    gapMissing: 'pon al menos una palabra entre signos de dólar ($) para indicar el hueco',
    oneAssociation: 'se necesita al menos una asociación',
    associationsFilled: 'todas las asociaciones deben estar rellenas',
    answerEmpty: 'la respuesta no puede estar vacía'
  },

  // licença dos jogos exportados (LICENSE.txt, imsmanifest.xml)
  license: {
    withAuthor: '“{title}”, de {author}, está bajo la licencia {license}.',
    withoutAuthor: '“{title}” está bajo la licencia {license}.',
    engineNotice: 'Motor del juego: Tales Ludos (https://talesludos.bcc.unifal-mg.edu.br/), también bajo la licencia CC BY-NC-SA 4.0.',
    fontNotice: 'La fuente Inter (carpeta font/) se distribuye bajo la SIL Open Font License 1.1 (font/OFL.txt).'
  },

  files: {
    invalidProject: 'El archivo no es un proyecto TalesLudos válido.',
    noProjectJson: 'El archivo no contiene project.json.',
    notProject: 'El archivo no es un proyecto TalesLudos.',
    newerVersion: 'Este proyecto se creó con una versión más reciente de TalesLudos.',
    noImage: 'El proyecto no tiene imagen de fondo.',
    runtimeFile: 'No se pudo leer el archivo del motor del juego: {path}'
  },

  media: {
    drag: 'Arrastra para cambiar el tamaño',
    left: 'Alinear a la izquierda',
    center: 'Centrar',
    right: 'Alinear a la derecha',
    smaller: 'Reducir',
    bigger: 'Ampliar',
    full: 'Ancho completo',
    remove: 'Borrar'
  },

  mapInstructions: {
    title: 'Cómo crear el juego',
    body: ({ touch }) => (
      <>
        <h4>Menú</h4>
        <ul className="list-unstyled">
          <li><Icon name="plus-circle" /> <b>Añadir marca:</b> haz clic en la imagen para incluir una nueva marca.</li>
          <li><Icon name="puzzle" /> <b>Editar marca:</b> haz clic en una marca para editar su escena y su desafío.</li>
          <li><Icon name="list-ol" /> <b>Ver todos los desafíos:</b> muestra todos los desafíos y permite reordenarlos.</li>
          {touch && (
            <li><Icon name="arrows-move" /> <b>Mover marca:</b> toca la marca y después la nueva posición.</li>
          )}
        </ul>

        <h4>Añadir marca</h4>
        <p>
          Haz clic en el botón <Icon name="plus-circle" /> y después en el lugar de la imagen donde quieres añadir la
          marca. Las marcas se unen en el orden en que se crean.
        </p>
        <img src={gif('create-mark.gif')} alt="Añadir marca" className="img-fluid d-block mx-auto my-2" />

        <h4>Editar marca</h4>
        <p>
          Haz clic en el botón <Icon name="puzzle" /> y después en la marca que quieres editar. La marca seleccionada
          se vuelve morada.
        </p>
        <img src={gif('edit-mark.gif')} alt="Editar marca" className="img-fluid d-block mx-auto my-2" />
        <p>
          El primer editor es para la <b>escena</b>, con el contenido relacionado con el desafío. Después elige el tipo
          de desafío. Hay 5 tipos:
        </p>
        <p><b>Verdadero o falso:</b> escribe la afirmación y marca la casilla de abajo si es verdadera.</p>
        <p>
          <b>Opción múltiple:</b> escribe la pregunta, añade las opciones con <Icon name="plus-circle-fill" /> y
          quítalas con <Icon name="trash" />. Marca la opción correcta.
        </p>
        <p>
          <b>Rellenar huecos:</b> escribe el texto y pon entre signos de dólar las palabras que el jugador debe
          rellenar. Por ejemplo: “Brasil es un país $tropical$ y su capital es $Brasília$.”
        </p>
        <p>
          <b>Asociación:</b> escribe la pregunta y añade los pares: en el primer campo el elemento y en el segundo el
          elemento asociado.
        </p>
        <p><b>Respuesta corta:</b> escribe la pregunta y la respuesta correcta en el campo “Respuesta”.</p>
        <p>
          Después haz clic en <b>Terminar edición</b>. Para borrar la marca, haz clic en <b>Eliminar marca</b>.
        </p>

        <h4>Ver todos los desafíos</h4>
        <p>
          Muestra la lista de escenas y desafíos en el orden del recorrido. Usa <Icon name="chevron-up" /> y{' '}
          <Icon name="chevron-down" /> para cambiar el orden; haz clic en un elemento para editarlo.
        </p>

        <h4>Mover marca</h4>
        {touch ? (
          <>
            <p>Haz clic en el botón <Icon name="arrows-move" />, toca la marca y después la nueva posición.</p>
            <img src={gif('move-mark-mobile.gif')} alt="Mover marca" className="img-fluid d-block mx-auto my-2" />
          </>
        ) : (
          <>
            <p>Haz clic en la marca y arrástrala a la nueva posición.</p>
            <img src={gif('move-mark.gif')} alt="Mover marca" className="img-fluid d-block mx-auto my-2" />
          </>
        )}
      </>
    )
  }
}
