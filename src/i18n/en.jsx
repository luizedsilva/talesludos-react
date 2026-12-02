// English texts. Same keys as pt.jsx.
import Icon from '../components/Icon'

const BASE = import.meta.env.BASE_URL
const gif = name => `${BASE}images/instructions/${name}`

export default {
  meta: {
    description: 'Tales Ludos: create educational games from a map, right in the browser and with no sign-up.'
  },
  language: { label: 'Language' },

  common: {
    notFound: 'Game not found in this browser',
    cancel: 'Cancel',
    no: 'No',
    yesDelete: 'Yes, delete',
    exportedMoodle: 'Game exported. In Moodle, set the SCORM activity’s Maximum grade to 100: the game sends a score from 0 to 100.',
    instructions: 'Instructions',
    back: 'Back',
    delete: 'Delete'
  },

  header: { home: 'Home page', myGames: 'My games', newGame: 'New game' },

  notFound: {
    title: 'Page not found',
    text: 'This path leads nowhere on the map. How about going back to the start?',
    home: 'Home page',
    myGames: 'My games'
  },

  home: {
    nav: {
      homeAria: 'Tales Ludos, home page',
      howItWorks: 'How it works',
      noSignup: 'No sign-up',
      manual: 'Manual',
      about: 'About',
      name: 'The name',
      cite: 'How to cite',
      online: 'TalesLudos online'
    },
    hero: {
      badge: 'New version, 100% in the browser',
      title: <>Create educational games <em>from a map</em></>,
      lead:
        'Choose an image, mark the places along the route and, at each one, present some content and a challenge. ' +
        'Nothing to install and no account to create.',
      example: 'Sample game'
    },
    noSignup: {
      title: 'No account needed',
      text: (
        <>
          In this new version, Tales Ludos runs entirely in your browser, like eXeLearning online.
          <strong> Games are saved locally</strong>, in your computer’s own browser: nothing is sent to a server,
          so there is no sign-up, login or password.
        </>
      ),
      note: (
        <>
          If the browser data is cleared, the games stored in it are deleted. Use <em>Save project to file</em> to
          download a <code>.tlud</code> file as a backup or to continue on another computer.
        </>
      )
    },
    how: {
      eyebrow: 'Step by step',
      title: 'How it works',
      lead: 'Four steps take you from an image to a game ready for the classroom.',
      steps: [
        { title: 'Choose the setting', text: 'Set the title, the introduction and a background image: a map, a floor plan, a landscape.' },
        { title: 'Mark the places', text: 'Click on the image to draw the game’s route, place by place.' },
        { title: 'Create scenes and challenges', text: 'At each place, present some content and set the player a challenge.' },
        { title: 'Export and share', text: 'Download the finished game and publish it on any website or in Moodle (SCORM).' }
      ]
    },
    characters: {
      eyebrow: 'Characters',
      title: 'Meet Cacá, Bibi, João and Léo',
      text:
        'Before starting the trail, the player chooses who will come along. The chosen character walks across ' +
        'the map place by place, celebrates every right answer and looks sad when the answer is wrong.',
      posesLabel: 'Character pose',
      poses: { idle: 'Waits', walk: 'Walks', alegre: 'Celebrates', triste: 'Looks sad' }
    },
    video: {
      eyebrow: 'Tutorial',
      title: 'See how to create a game',
      lead:
        'Building the game “Van Gogh’s Starry Night”: marking the places on the painting, creating scenes and ' +
        'challenges, playing the trail and exporting it.',
      file: 'como-criar-um-jogo-en',
      languageNote: '',
      aria: 'Tutorial: how to create a game in Tales Ludos',
      fallback: 'Your browser cannot play videos.',
      download: 'Download the video'
    },
    manual: {
      title: 'Tales Ludos Manual',
      text: (
        <>
          Want to go beyond the video? The book <em>Manual Tales Ludos</em> (in Portuguese), published by Pimenta
          Cultural, introduces the tool and guides you step by step through creating educational games.
        </>
      ),
      button: 'Open the book'
    },
    features: {
      eyebrow: 'Features',
      title: 'Why use it',
      lead: 'Made for teachers: easy to learn and free to use.',
      items: [
        { title: 'No sign-up', text: 'Open it and start creating. There is no login, password or account.' },
        { title: 'Saved on your computer', text: 'Games stay in the browser and can be saved to a .tlud file.' },
        { title: 'Grades in Moodle', text: 'The exported game is a SCORM 1.2 package that sends the student’s grade to the LMS.' },
        { title: 'Runs anywhere', text: 'HTML5 and JavaScript: computers, tablets and smartphones.' },
        { title: 'A trail with lives', text: 'The places become a trail: answer the challenge correctly to move on, without losing all your lives.' },
        { title: 'Free and open', text: 'Developed at UNIFAL-MG, with the source code available on GitHub.' }
      ]
    },
    about: {
      eyebrow: 'About',
      title: 'A UNIFAL-MG project',
      text:
        'Tales Ludos is an easy-to-learn online tool for building games based on settings, places, characters, ' +
        'animations and interactions. It is part of a group of UNIFAL-MG projects that promote active learning ' +
        'methods in creating and sharing materials for all forms and levels of education.',
      values: [
        { title: 'Collaboration', text: 'Born in a university setting, the project is collaborative both inside and outside it.' },
        { title: 'Welcoming', text: 'It aims to be close to people, with an inviting visual identity.' },
        { title: 'Dissemination', text: 'It creates, records and values materials, and above all spreads knowledge.' },
        { title: 'Accessible', text: 'It is free: more collaboration and more shared knowledge.' }
      ]
    },
    name: {
      eyebrow: 'The name',
      title: <><em lang="la">Tales ludos</em>: “games like these”</>,
      text: (
        <>
          In Latin, <em lang="la">tales ludos</em> means “such games” or “games like these”, that is, games of this
          kind. <em lang="la">Tales</em> is the plural of <em lang="la">talis</em>, “such” or “of such a nature”.{' '}
          <em lang="la">Ludos</em> is the plural of <em lang="la">ludus</em> in the accusative case, the form used
          for the object of a verb. A sentence such as <em lang="la">tales ludos amo</em> means “I love games like
          these”.
        </>
      ),
      sub: 'Meanings that strengthen the name',
      items: [
        {
          title: 'Ludus: school and training',
          text: (
            <>
              <em lang="la">Ludus</em> also means school and training. The <em lang="la">ludus litterarius</em> was the
              school where children learned to read and write; the <em lang="la">ludus gladiatorius</em>, the place
              where gladiators trained.
            </>
          )
        },
        {
          title: 'Tali: the Roman dice',
          text: (
            <>
              <em lang="la">Tales</em> recalls <em lang="la">tali</em>, the small knucklebones the Romans used as dice.
              Playing with them was <em lang="la">talis ludere</em>. The likeness is not grammatical, but it ties the
              name to the tradition of play.
            </>
          )
        },
        {
          title: 'Tales: stories',
          text: (
            <>
              In English, <em>tales</em> are stories. To English readers, the name suggests “playable stories”, which
              fits the role of narrative in Huizinga’s magic circle.
            </>
          )
        }
      ]
    },
    contact: {
      title: 'Creator and contact',
      text: <>Project conceived by <strong>Prof. Luiz Eduardo da Silva</strong>.</>
    },
    cite: {
      title: 'How to cite',
      copy: 'Copy reference',
      copied: 'Copied!',
      copiedSr: 'Reference copied.'
    },
    history: {
      title: 'History',
      items: [
        {
          title: 'First version',
          text:
            'In the first version, the game was defined on a single screen. On the left were the options for adding ' +
            'scenes and challenges, and on the right the tool for drawing the game’s route. For each scene created, ' +
            'a matching mark was added to the drawing area, and for each scene the author could also define the ' +
            'challenges. This version was developed by Computer Science scholarship students Henrique dos Santos ' +
            'Wisniewski, Filipe Parisoto Ribeiro, Denner Azevedo Rocha and Henrique Alves de Oliveira, supervised by ' +
            'analyst Luis Philipe Garroni Andrade and coordinated by staff member Marcos de Abreu Nery and professors ' +
            'Luiz Eduardo da Silva and Gabriel Gerber Hornink.'
        },
        {
          title: 'Second version',
          text:
            'In this version, game authors registered on the platform to build their games, which were stored on a ' +
            'server. On the game creation or editing screen, the user entered the title, a description and the ' +
            'background image. In the next step, the author added the game’s dynamics: marking places on the ' +
            'background image and defining the teaching sequence of content and activities along that route.'
        },
        {
          title: 'Current version (React)',
          text:
            'The tool now runs entirely in the browser, with no sign-up. Games are stored in the browser itself and ' +
            'can be saved to a file to continue editing later. The end result is a .zip file with the image and the ' +
            'game’s dynamics: just unzip it and open "index.html". The game can also be embedded in Moodle and other ' +
            'platforms that accept learning objects in SCORM format.'
        }
      ]
    },
    cta: {
      title: 'Ready to create your game?',
      text: 'It’s free, needs no sign-up and runs right in the browser.'
    },
    support: 'Support',
    builtWith: 'Built with',
    footer: {
      text: 'A UNIFAL-MG project conceived by Prof. Luiz Eduardo da Silva · free and open source',
      contact: 'Contact',
      manual: 'Manual (book)',
      cite: 'How to cite',
      source: 'Source code',
      license: ({ url }) => <>Tales Ludos and the games created with it are licensed under <a href={url} rel="license">CC BY-NC-SA 4.0</a>.</>
    }
  },

  list: {
    title: 'My games',
    newGame: 'New game',
    openProject: 'Open project',
    storedInfo: ({ ext }) => (
      <>
        Games are stored in this browser. Use <Icon name="save" /> to save the project to a{' '}
        <code>{ext}</code> file (as a backup or to continue on another computer) and{' '}
        <Icon name="file-earmark-zip" /> to export the finished game for publishing.
      </>
    ),
    colTitle: 'Title',
    colUpdated: 'Last changed',
    colOptions: 'Options',
    loading: 'loading...',
    empty: 'No games yet. Create a new game or open a project file.',
    editData: 'Edit details',
    editMap: 'Edit map and challenges',
    details: 'Details',
    preview: 'Preview the game',
    saveFile: 'Save project to file',
    export: 'Export game (.zip)',
    listError: 'Error listing games',
    opened: '"{title}" opened',
    openError: 'Error opening project',
    copySuffix: '(copy)',
    exporting: 'Building the game package...',
    exportError: 'Error exporting',
    previewError: 'Error opening preview',
    saveFileError: 'Error saving file',
    conflictTitle: 'Game already exists',
    openAsCopy: 'Open as a copy',
    replace: 'Replace',
    conflictText: ({ title }) => (
      <>
        The game <b>{title}</b> is already in this browser. Do you want to replace it with the version in the file
        or open the file as a copy?
      </>
    )
  },

  listInstructions: {
    title: 'Game list',
    intro: 'This screen shows the games stored in this browser. The options are:',
    items: {
      editData: ['Edit details', 'Changes the game’s title, description, area and background image.'],
      editMap: ['Edit map', 'Marks the places on the image and defines the scenes and challenges along the route.'],
      details: ['Details', 'Shows the game’s details and lets you delete it from this browser.'],
      preview: ['Preview', 'Opens the game in a new browser tab, so you can try it as students will see it.'],
      save: ['Save project',
        <>Downloads a <code>.tlud</code> file with the whole project. Use it as a backup or to continue editing on
          another computer, with the <b>Open project</b> button.</>],
      export: ['Export game',
        <>Downloads a <code>.zip</code> with the finished game. Unzip it and open <code>index.html</code>, publish
          it on a website or upload it to Moodle as a SCORM package. In Moodle, set the activity’s <b>Maximum grade</b>
          to <b>100</b>: the game sends a score from 0 to 100.</>]
    }
  },

  details: {
    imageAlt: 'Game image',
    area: 'Area: {area}',
    author: 'Author(s): {author}',
    deleteError: 'Error deleting the game',
    deleteTitle: 'Delete game',
    deleteText: ({ title }) => (
      <>
        Do you really want to delete the game <b>{title}</b>? If you haven’t saved the project to a file, it will be
        lost.
      </>
    )
  },

  form: {
    newTitle: 'New game',
    editTitle: 'Edit game',
    imageRequired: 'Choosing an IMAGE is required',
    saveError: 'Error saving the game',
    titleLabel: 'Title:',
    titlePlaceholder: 'Type the title',
    titleHelp: 'Type a title for the game',
    authorLabel: 'Author(s):',
    authorPlaceholder: 'Name of the person who created the game',
    authorHelp: 'Optional. Shown in the game’s licence notice (CC BY-NC-SA 4.0), which credits its creator.',
    descriptionLabel: 'Description:',
    descriptionHelp: 'Write an introduction to the game',
    imageLabel: 'Image',
    imageHelp: 'Choose the game’s background image',
    imageCurrent: ' (current: {name})',
    imageAlt: 'Background image',
    areaLabel: 'Area:',
    areaChoose: 'Choose the area',
    areaHelp: 'Choose the field of knowledge related to the game',
    submit: 'Save and edit the map'
  },

  areas: {
    1: 'Exact and Earth Sciences',
    2: 'Biological Sciences',
    3: 'Engineering/Technology',
    4: 'Health Sciences',
    5: 'Agricultural Sciences',
    6: 'Social Sciences',
    7: 'Humanities',
    8: 'Linguistics',
    9: 'Literature and Arts'
  },

  map: {
    noImage: 'The game has no background image. Choose one in Edit details.',
    intro: (
      <>
        With the background image chosen, define how the game works. Click <strong>Instructions</strong> for a
        detailed explanation of each option in the menu below.
      </>
    ),
    modeAdd: 'Add mark',
    modeEdit: 'Edit a mark’s scene and challenge',
    modeMove: 'Move mark',
    showAll: 'See all challenges',
    hintAdd: 'Click on the image to add marks; drag a mark to move it.',
    hintEdit: 'Click on a mark to edit its scene and challenge.',
    hintMove: 'Tap the mark and then its new position.',
    legendAria: 'Trail legend',
    legendReady: 'Place ready',
    legendMissing: 'No challenge',
    legendSelected: 'Selected',
    legendNote: 'The player follows the trail in numerical order.',
    missing: 'Marks with a red border have no challenge yet: {list}.',
    start: 'Start',
    end: 'End',
    stepDone: 'Step {n} finished',
    noMarks: 'The game has no marks on the map yet',
    missingWarn: 'Marks without a challenge: {list}',
    saved: 'Saved successfully',
    saveError: 'Error saving',
    previewError: 'Error opening preview',
    saveFileError: 'Error saving file',
    exportError: 'Error exporting',
    stepCard: 'Scene and challenge {n}',
    noChallenge: 'no challenge',
    moveUp: 'Move up',
    moveDown: 'Move down',
    save: 'Save',
    preview: 'Preview',
    saveFile: 'Save project to file',
    export: 'Export game (.zip)',
    backToList: 'Back to list',
    savedAt: 'Saved at {time}',
    deleteTitle: 'Delete mark',
    deleteText: 'Delete mark {n} together with its scene and challenge? The following marks will be renumbered.'
  },

  step: {
    sceneTitle: 'Scene {n} description',
    challengeTitle: 'Challenge {n}',
    typeAria: 'Challenge type',
    chooseType: 'Choose the question type',
    trueLabel: 'Tick if the statement is true',
    correctOption: 'Correct option',
    optionPlaceholder: 'Write the option here',
    removeOption: 'Remove option',
    addOption: 'Add option',
    markCorrect: 'Select the correct option.',
    gapHelp: (
      <>
        To create a fill-in-the-blank field, put the word between dollar signs ($).{' '}
        <strong>For example:</strong> The $sky$ is blue. The player must fill in the field with the word “sky”.
      </>
    ),
    item: 'Item',
    associated: 'Matching item',
    removeAssociation: 'Remove pair',
    addAssociation: 'Add pair',
    answer: 'Answer',
    answerPlaceholder: 'Write the answer here',
    feedbackLabel: 'Feedback for a wrong answer',
    optional: '(optional)',
    feedbackPlaceholder: 'Write some guidance for players who get it wrong',
    feedbackHelp: 'If filled in, it is shown to players when they get it wrong, before they review the scene.',
    fixBefore: 'Fix before finishing: {list}.',
    finish: 'Finish editing',
    deleteMark: 'Delete mark'
  },

  challengeTypes: {
    1: 'True or false',
    2: 'Multiple choice',
    3: 'Fill in the blank',
    4: 'Matching',
    5: 'Short answer'
  },

  validation: {
    sceneEmpty: 'the scene cannot be empty',
    challengeEmpty: 'the challenge cannot be empty',
    typeMissing: 'no challenge type was selected',
    twoOptions: 'at least two options are needed',
    optionsFilled: 'all options must be filled in',
    correctMissing: 'the correct option was not selected',
    gapMissing: 'put at least one word between dollar signs ($) to mark the blank',
    oneAssociation: 'at least one pair is needed',
    associationsFilled: 'all pairs must be filled in',
    answerEmpty: 'the answer cannot be empty'
  },

  // licença dos jogos exportados (LICENSE.txt, imsmanifest.xml)
  license: {
    withAuthor: '“{title}” by {author} is licensed under {license}.',
    withoutAuthor: '“{title}” is licensed under {license}.',
    engineNotice: 'Game engine: Tales Ludos (https://talesludos.bcc.unifal-mg.edu.br/), also licensed under CC BY-NC-SA 4.0.',
    fontNotice: 'The Inter font (font/ folder) is distributed under the SIL Open Font License 1.1 (font/OFL.txt).'
  },

  files: {
    invalidProject: 'The file is not a valid TalesLudos project.',
    noProjectJson: 'The file does not contain project.json.',
    notProject: 'The file is not a TalesLudos project.',
    newerVersion: 'This project was created by a newer version of TalesLudos.',
    noImage: 'The project has no background image.',
    runtimeFile: 'Could not read the game engine file: {path}'
  },

  media: {
    drag: 'Drag to resize',
    left: 'Align left',
    center: 'Center',
    right: 'Align right',
    smaller: 'Smaller',
    bigger: 'Bigger',
    full: 'Full width',
    remove: 'Delete'
  },

  mapInstructions: {
    title: 'How to create the game',
    body: ({ touch }) => (
      <>
        <h4>Menu</h4>
        <ul className="list-unstyled">
          <li><Icon name="plus-circle" /> <b>Add mark:</b> click on the image to add a new mark.</li>
          <li><Icon name="puzzle" /> <b>Edit mark:</b> click on a mark to edit its scene and challenge.</li>
          <li><Icon name="list-ol" /> <b>See all challenges:</b> shows all challenges and lets you reorder them.</li>
          {touch && (
            <li><Icon name="arrows-move" /> <b>Move mark:</b> tap the mark and then its new position.</li>
          )}
        </ul>

        <h4>Add mark</h4>
        <p>
          Click the <Icon name="plus-circle" /> button and then click on the image where you want to add the mark.
          Marks are linked in the order they are created.
        </p>
        <img src={gif('create-mark.gif')} alt="Add mark" className="img-fluid d-block mx-auto my-2" />

        <h4>Edit mark</h4>
        <p>
          Click the <Icon name="puzzle" /> button and then click on the mark you want to edit. The selected mark turns
          purple.
        </p>
        <img src={gif('edit-mark.gif')} alt="Edit mark" className="img-fluid d-block mx-auto my-2" />
        <p>
          The first editor is for the <b>scene</b>, with the content related to the challenge. Then choose the
          challenge type. There are 5 types:
        </p>
        <p><b>True or false:</b> write the statement and tick the box below it if it is true.</p>
        <p>
          <b>Multiple choice:</b> write the question, add options with <Icon name="plus-circle-fill" /> and remove them
          with <Icon name="trash" />. Select the correct option.
        </p>
        <p>
          <b>Fill in the blank:</b> write the text and put the words the player must fill in between dollar signs.
          For example: “Brazil is a $tropical$ country and its capital is $Brasília$.”
        </p>
        <p>
          <b>Matching:</b> write the question and add the pairs: the item in the first field and the matching item in
          the second.
        </p>
        <p><b>Short answer:</b> write the question and the correct answer in the “Answer” field.</p>
        <p>
          Then click <b>Finish editing</b>. To remove the mark, click <b>Delete mark</b>.
        </p>

        <h4>See all challenges</h4>
        <p>
          Shows the list of scenes and challenges in route order. Use <Icon name="chevron-up" /> and{' '}
          <Icon name="chevron-down" /> to change the order; click an item to edit it.
        </p>

        <h4>Move mark</h4>
        {touch ? (
          <>
            <p>Click the <Icon name="arrows-move" /> button, tap the mark and then its new position.</p>
            <img src={gif('move-mark-mobile.gif')} alt="Move mark" className="img-fluid d-block mx-auto my-2" />
          </>
        ) : (
          <>
            <p>Click the mark and drag it to its new position.</p>
            <img src={gif('move-mark.gif')} alt="Move mark" className="img-fluid d-block mx-auto my-2" />
          </>
        )}
      </>
    )
  }
}
