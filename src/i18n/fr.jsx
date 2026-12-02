// Textes en français. Mêmes clés que pt.jsx.
// Espace insécable ( ) avant « ; : ! ? » et à l'intérieur des guillemets.
import Icon from '../components/Icon'

const BASE = import.meta.env.BASE_URL
const gif = name => `${BASE}images/instructions/${name}`

export default {
  meta: {
    description: 'Tales Ludos : créez des jeux éducatifs à partir d’une carte, directement dans le navigateur et sans inscription.'
  },
  language: { label: 'Langue' },

  common: {
    notFound: 'Jeu introuvable dans ce navigateur',
    cancel: 'Annuler',
    no: 'Non',
    yesDelete: 'Oui, supprimer',
    exportedMoodle: 'Jeu exporté. Dans Moodle, réglez la Note maximale de l’activité SCORM sur 100 : le jeu envoie une note de 0 à 100.',
    instructions: 'Instructions',
    back: 'Retour',
    delete: 'Supprimer'
  },

  header: { home: 'Page d’accueil', myGames: 'Mes jeux', newGame: 'Nouveau jeu' },

  notFound: {
    title: 'Page introuvable',
    text: 'Ce chemin ne mène nulle part sur la carte. Et si vous reveniez au départ ?',
    home: 'Page d’accueil',
    myGames: 'Mes jeux'
  },

  home: {
    nav: {
      homeAria: 'Tales Ludos, page d’accueil',
      howItWorks: 'Fonctionnement',
      noSignup: 'Sans inscription',
      manual: 'Manuel',
      about: 'À propos',
      name: 'Le nom',
      cite: 'Comment citer',
      online: 'TalesLudos en ligne'
    },
    hero: {
      badge: 'Nouvelle version, 100 % dans le navigateur',
      title: <>Créez des jeux éducatifs <em>à partir d’une carte</em></>,
      lead:
        'Choisissez une image, marquez les lieux du parcours et, à chacun, présentez un contenu et un défi. ' +
        'Rien à installer, aucun compte à créer.',
      example: 'Exemple de jeu'
    },
    noSignup: {
      title: 'Pas besoin de créer un compte',
      text: (
        <>
          Dans cette nouvelle version, Tales Ludos fonctionne entièrement dans votre navigateur, comme eXeLearning en
          ligne. <strong>Les jeux sont enregistrés localement</strong>, dans le navigateur de votre ordinateur :
          rien n’est envoyé à un serveur, il n’y a donc ni inscription, ni identifiant, ni mot de passe.
        </>
      ),
      note: (
        <>
          Si les données du navigateur sont effacées, les jeux qu’il contient sont supprimés. Utilisez{' '}
          <em>Enregistrer le projet dans un fichier</em> pour télécharger un <code>.tlud</code> comme copie de
          sauvegarde ou pour continuer sur un autre ordinateur.
        </>
      )
    },
    how: {
      eyebrow: 'Pas à pas',
      title: 'Comment ça marche',
      lead: 'Quatre étapes séparent une image d’un jeu prêt pour la classe.',
      steps: [
        { title: 'Choisissez le décor', text: 'Définissez le titre, la présentation et une image de fond : une carte, un plan, un paysage.' },
        { title: 'Marquez les lieux', text: 'Cliquez sur l’image pour tracer le parcours du jeu, lieu par lieu.' },
        { title: 'Créez scènes et défis', text: 'À chaque lieu, présentez un contenu et proposez un défi au joueur.' },
        { title: 'Exportez et partagez', text: 'Téléchargez le jeu terminé et publiez-le sur n’importe quel site ou dans Moodle (SCORM).' }
      ]
    },
    characters: {
      eyebrow: 'Personnages',
      title: 'Voici Cacá, Bibi, João et Léo',
      text:
        'Avant de commencer le parcours, le joueur choisit qui l’accompagnera. Le personnage choisi parcourt la ' +
        'carte lieu par lieu, fête chaque bonne réponse et devient triste quand la réponse est fausse.',
      posesLabel: 'Pose des personnages',
      poses: { idle: 'Attend', walk: 'Marche', alegre: 'Fait la fête', triste: 'Est triste' }
    },
    video: {
      eyebrow: 'Tutoriel',
      title: 'Voyez comment créer un jeu',
      lead:
        'La construction du jeu « La Nuit étoilée de Van Gogh » : marquer les lieux sur le tableau, ' +
        'créer les scènes et les défis, jouer le parcours et l’exporter.',
      file: 'como-criar-um-jogo-fr',
      languageNote: '',
      aria: 'Tutoriel : comment créer un jeu dans Tales Ludos',
      fallback: 'Votre navigateur ne peut pas lire les vidéos.',
      download: 'Téléchargez la vidéo'
    },
    manual: {
      title: 'Manuel Tales Ludos',
      text: (
        <>
          Envie d’aller plus loin que la vidéo ? Le livre <em>Manual Tales Ludos</em> (en portugais), publié par
          Pimenta Cultural, présente l’outil et guide pas à pas la création de jeux éducatifs.
        </>
      ),
      button: 'Accéder au livre'
    },
    features: {
      eyebrow: 'Fonctionnalités',
      title: 'Pourquoi l’utiliser',
      lead: 'Conçu pour les enseignants : simple à apprendre et libre d’utilisation.',
      items: [
        { title: 'Sans inscription', text: 'Ouvrez et commencez à créer. Pas d’identifiant, de mot de passe ni de compte.' },
        { title: 'Enregistré sur votre ordinateur', text: 'Les jeux restent dans le navigateur et peuvent être enregistrés dans un fichier .tlud.' },
        { title: 'Note dans Moodle', text: 'Le jeu exporté est un paquet SCORM 1.2 qui envoie la note de l’élève à la plateforme.' },
        { title: 'Fonctionne partout', text: 'HTML5 et JavaScript : ordinateurs, tablettes et smartphones.' },
        { title: 'Un parcours avec des vies', text: 'Les lieux forment un parcours : réussissez le défi pour avancer, sans perdre toutes vos vies.' },
        { title: 'Gratuit et ouvert', text: 'Développé à l’UNIFAL-MG, avec le code disponible sur GitHub.' }
      ]
    },
    about: {
      eyebrow: 'À propos',
      title: 'Un projet de l’UNIFAL-MG',
      text:
        'Tales Ludos est un outil en ligne facile à prendre en main pour construire des jeux fondés sur des décors, ' +
        'des lieux, des personnages, des animations et des interactions. Il fait partie d’un ensemble de projets de ' +
        'l’UNIFAL-MG qui diffuse les pédagogies actives dans la création et le partage de ressources pour toutes les ' +
        'modalités et tous les niveaux d’enseignement.',
      values: [
        { title: 'Collaboration', text: 'Né dans un espace universitaire, le projet est collaboratif, à l’intérieur comme à l’extérieur.' },
        { title: 'Accueillant', text: 'Il veut se rapprocher des gens, avec une identité visuelle engageante.' },
        { title: 'Diffusion', text: 'Il crée, enregistre et valorise des ressources, et surtout diffuse le savoir.' },
        { title: 'Accessible', text: 'Il est gratuit : plus de collaboration et plus de savoir partagé.' }
      ]
    },
    name: {
      eyebrow: 'Le nom',
      title: <><em lang="la">Tales ludos</em> : « des jeux comme ça »</>,
      text: (
        <>
          En latin, <em lang="la">tales ludos</em> veut dire « de tels jeux » ou « des jeux comme
          ça », c’est-à-dire des jeux de ce genre. <em lang="la">Tales</em> est le pluriel de{' '}
          <em lang="la">talis</em>, « tel » ou « de telle nature ». <em lang="la">Ludos</em> est
          le pluriel de <em lang="la">ludus</em> à l’accusatif, la forme employée pour le complément d’objet d’un
          verbe. Une phrase comme <em lang="la">tales ludos amo</em> signifie « j’aime les jeux comme ça ».
        </>
      ),
      sub: 'Des sens qui renforcent le nom',
      items: [
        {
          title: 'Ludus : école et entraînement',
          text: (
            <>
              <em lang="la">Ludus</em> veut aussi dire école et entraînement. Le <em lang="la">ludus litterarius</em>{' '}
              était l’école des premières lettres ; le <em lang="la">ludus gladiatorius</em>, le lieu où
              s’entraînaient les gladiateurs.
            </>
          )
        },
        {
          title: 'Tali : les dés romains',
          text: (
            <>
              <em lang="la">Tales</em> rappelle <em lang="la">tali</em>, les osselets d’astragale que les Romains
              utilisaient comme dés. Jouer avec eux se disait <em lang="la">talis ludere</em>. La ressemblance ne vient
              pas de la grammaire, mais elle relie le nom à la tradition du jeu.
            </>
          )
        },
        {
          title: 'Tales : des histoires',
          text: (
            <>
              En anglais, <em lang="en">tales</em> sont des histoires. Pour qui lit l’anglais, le nom évoque des
              « histoires jouables », ce qui s’accorde avec le rôle du récit dans le cercle magique de Huizinga.
            </>
          )
        }
      ]
    },
    contact: {
      title: 'Conception et contact',
      text: <>Projet conçu par le <strong>Prof. Luiz Eduardo da Silva</strong>.</>
    },
    cite: {
      title: 'Comment citer',
      copy: 'Copier la référence',
      copied: 'Copié !',
      copiedSr: 'Référence copiée.'
    },
    history: {
      title: 'Historique',
      items: [
        {
          title: 'Première version',
          text:
            'Dans la version initiale, le jeu était défini sur un seul écran. À gauche se trouvaient les options ' +
            'pour ajouter des scènes et des défis, et à droite l’outil de dessin du parcours du jeu. Pour chaque ' +
            'scène créée, une marque correspondante était ajoutée à la zone de dessin, et pour chaque scène l’auteur ' +
            'pouvait aussi définir les défis. Cette version a été développée par les étudiants boursiers en ' +
            'informatique Henrique dos Santos Wisniewski, Filipe Parisoto Ribeiro, Denner Azevedo Rocha et Henrique ' +
            'Alves de Oliveira, sous la supervision de l’analyste Luis Philipe Garroni Andrade et la coordination de ' +
            'Marcos de Abreu Nery et des professeurs Luiz Eduardo da Silva et Gabriel Gerber Hornink.'
        },
        {
          title: 'Deuxième version',
          text:
            'Dans cette version, l’auteur s’inscrivait sur la plateforme pour construire ses jeux, qui étaient ' +
            'stockés sur un serveur. Sur l’écran de création ou de modification, l’utilisateur indiquait le titre, ' +
            'une description et l’image de fond du jeu. À l’étape suivante, l’auteur ajoutait la dynamique du jeu, ' +
            'c’est-à-dire qu’il marquait des lieux sur l’image de fond et définissait la séquence pédagogique de ' +
            'contenus et d’activités de ce parcours.'
        },
        {
          title: 'Version actuelle (React)',
          text:
            'L’outil fonctionne désormais entièrement dans le navigateur, sans inscription. Les jeux sont stockés ' +
            'dans le navigateur lui-même et peuvent être enregistrés dans un fichier pour reprendre la modification ' +
            'plus tard. Le résultat final est un fichier .zip contenant l’image et la dynamique du jeu : il ' +
            'suffit de le décompresser et d’ouvrir "index.html". Le jeu peut aussi être intégré dans Moodle et dans ' +
            'd’autres plateformes qui acceptent les objets d’apprentissage au format SCORM.'
        }
      ]
    },
    cta: {
      title: 'Prêt à créer votre jeu ?',
      text: 'C’est gratuit, sans inscription et directement dans le navigateur.'
    },
    support: 'Soutien',
    builtWith: 'Développé avec',
    footer: {
      text: 'Un projet de l’UNIFAL-MG conçu par le Prof. Luiz Eduardo da Silva · gratuit et open source',
      contact: 'Contact',
      manual: 'Manuel (livre)',
      cite: 'Comment citer',
      source: 'Code source',
      license: ({ url }) => <>Tales Ludos et les jeux créés avec lui sont mis à disposition selon les termes de la licence <a href={url} rel="license">CC BY-NC-SA 4.0</a>.</>
    }
  },

  list: {
    title: 'Mes jeux',
    newGame: 'Nouveau jeu',
    openProject: 'Ouvrir un projet',
    storedInfo: ({ ext }) => (
      <>
        Les jeux sont stockés dans ce navigateur. Utilisez <Icon name="save" /> pour enregistrer le projet dans un
        fichier <code>{ext}</code> (copie de sauvegarde ou pour continuer sur un autre ordinateur) et{' '}
        <Icon name="file-earmark-zip" /> pour exporter le jeu prêt à publier.
      </>
    ),
    colTitle: 'Titre',
    colUpdated: 'Modifié le',
    colOptions: 'Options',
    loading: 'chargement...',
    empty: 'Aucun jeu pour l’instant. Créez un nouveau jeu ou ouvrez un fichier de projet.',
    editData: 'Modifier les informations',
    editMap: 'Modifier la carte et les défis',
    details: 'Détails',
    preview: 'Aperçu du jeu',
    saveFile: 'Enregistrer le projet dans un fichier',
    export: 'Exporter le jeu (.zip)',
    listError: 'Erreur lors du chargement des jeux',
    opened: '« {title} » ouvert',
    openError: 'Erreur lors de l’ouverture du projet',
    copySuffix: '(copie)',
    exporting: 'Création du paquet du jeu...',
    exportError: 'Erreur lors de l’export',
    previewError: 'Erreur lors de l’aperçu',
    saveFileError: 'Erreur lors de l’enregistrement du fichier',
    conflictTitle: 'Le jeu existe déjà',
    openAsCopy: 'Ouvrir comme copie',
    replace: 'Remplacer',
    conflictText: ({ title }) => (
      <>
        Le jeu <b>{title}</b> est déjà dans ce navigateur. Voulez-vous le remplacer par la version du fichier ou
        ouvrir le fichier comme une copie ?
      </>
    )
  },

  listInstructions: {
    title: 'Liste des jeux',
    intro: 'Cet écran présente les jeux stockés dans ce navigateur. Les options sont :',
    items: {
      editData: ['Modifier les informations', 'Change le titre, la description, le domaine et l’image de fond du jeu.'],
      editMap: ['Modifier la carte', 'Marque les lieux sur l’image et définit les scènes et les défis du parcours.'],
      details: ['Détails', 'Affiche les informations du jeu et permet de le supprimer de ce navigateur.'],
      preview: ['Aperçu', 'Ouvre le jeu dans un nouvel onglet, pour l’essayer comme l’élève le verra.'],
      save: ['Enregistrer le projet',
        <>Télécharge un fichier <code>.tlud</code> avec tout le projet. Utilisez-le comme copie de sauvegarde ou
          pour continuer la modification sur un autre ordinateur, avec le bouton <b>Ouvrir un projet</b>.</>],
      export: ['Exporter le jeu',
        <>Télécharge un <code>.zip</code> avec le jeu terminé. Décompressez-le et ouvrez <code>index.html</code>,
          publiez-le sur un site ou envoyez-le dans Moodle comme paquet SCORM. Dans Moodle, réglez la <b>Note
          maximale</b> de l’activité sur <b>100</b> : le jeu envoie une note de 0 à 100.</>]
    }
  },

  details: {
    imageAlt: 'Image du jeu',
    area: 'Domaine : {area}',
    author: 'Auteur(s) : {author}',
    deleteError: 'Erreur lors de la suppression du jeu',
    deleteTitle: 'Supprimer le jeu',
    deleteText: ({ title }) => (
      <>
        Voulez-vous vraiment supprimer le jeu <b>{title}</b> ? Si vous n’avez pas enregistré le projet dans un
        fichier, il sera perdu.
      </>
    )
  },

  form: {
    newTitle: 'Nouveau jeu',
    editTitle: 'Modifier le jeu',
    imageRequired: 'Le choix d’une IMAGE est obligatoire',
    saveError: 'Erreur lors de l’enregistrement du jeu',
    titleLabel: 'Titre :',
    titlePlaceholder: 'Saisissez le titre',
    titleHelp: 'Saisissez un titre pour le jeu',
    authorLabel: 'Auteur(s) :',
    authorPlaceholder: 'Nom de la personne qui a créé le jeu',
    authorHelp: 'Facultatif. Apparaît dans la mention de licence du jeu (CC BY-NC-SA 4.0), qui crédite la personne qui l’a créé.',
    descriptionLabel: 'Description :',
    descriptionHelp: 'Rédigez une présentation du jeu',
    imageLabel: 'Image',
    imageHelp: 'Choisissez l’image de fond du jeu',
    imageCurrent: ' (actuelle : {name})',
    imageAlt: 'Image de fond',
    areaLabel: 'Domaine :',
    areaChoose: 'Choisissez le domaine',
    areaHelp: 'Choisissez le domaine de connaissances lié au jeu',
    submit: 'Enregistrer et modifier la carte'
  },

  areas: {
    1: 'Sciences exactes et de la Terre',
    2: 'Sciences biologiques',
    3: 'Ingénierie/Technologie',
    4: 'Sciences de la santé',
    5: 'Sciences agronomiques',
    6: 'Sciences sociales',
    7: 'Sciences humaines',
    8: 'Linguistique',
    9: 'Lettres et arts'
  },

  map: {
    noImage: 'Le jeu n’a pas d’image de fond. Choisissez-en une dans Modifier les informations.',
    intro: (
      <>
        Avec l’image de fond choisie, définissez la dynamique du jeu. Cliquez sur <strong>Instructions</strong> pour
        une explication détaillée de chaque option du menu ci-dessous.
      </>
    ),
    modeAdd: 'Ajouter une marque',
    modeEdit: 'Modifier la scène et le défi d’une marque',
    modeMove: 'Déplacer une marque',
    showAll: 'Voir tous les défis',
    hintAdd: 'Cliquez sur l’image pour ajouter des marques ; faites glisser une marque pour la déplacer.',
    hintEdit: 'Cliquez sur une marque pour modifier la scène et le défi.',
    hintMove: 'Touchez la marque, puis sa nouvelle position.',
    legendAria: 'Légende du parcours',
    legendReady: 'Lieu prêt',
    legendMissing: 'Sans défi',
    legendSelected: 'Sélectionné',
    legendNote: 'Le joueur suit le parcours dans l’ordre des numéros.',
    missing: 'Les marques à bordure rouge n’ont pas encore de défi : {list}.',
    start: 'Départ',
    end: 'Arrivée',
    stepDone: 'Étape {n} terminée',
    noMarks: 'Le jeu n’a encore aucune marque sur la carte',
    missingWarn: 'Marques sans défi : {list}',
    saved: 'Enregistré avec succès',
    saveError: 'Erreur lors de l’enregistrement',
    previewError: 'Erreur lors de l’aperçu',
    saveFileError: 'Erreur lors de l’enregistrement du fichier',
    exportError: 'Erreur lors de l’export',
    stepCard: 'Scène et défi {n}',
    noChallenge: 'sans défi',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    save: 'Enregistrer',
    preview: 'Aperçu',
    saveFile: 'Enregistrer le projet dans un fichier',
    export: 'Exporter le jeu (.zip)',
    backToList: 'Retour à la liste',
    savedAt: 'Enregistré à {time}',
    deleteTitle: 'Supprimer la marque',
    deleteText: 'Supprimer la marque {n} avec sa scène et son défi ? Les marques suivantes seront renumérotées.'
  },

  step: {
    sceneTitle: 'Description de la scène {n}',
    challengeTitle: 'Défi {n}',
    typeAria: 'Type de défi',
    chooseType: 'Choisissez le type de question',
    trueLabel: 'Cochez si l’affirmation est vraie',
    correctOption: 'Bonne réponse',
    optionPlaceholder: 'Écrivez l’option ici',
    removeOption: 'Retirer l’option',
    addOption: 'Ajouter une option',
    markCorrect: 'Cochez la bonne réponse.',
    gapHelp: (
      <>
        Pour créer un texte à trous, placez le mot entre des signes dollar ($).{' '}
        <strong>Par exemple :</strong> Le $ciel$ est bleu. Le joueur devra remplir le champ avec le mot
        « ciel ».
      </>
    ),
    item: 'Élément',
    associated: 'Élément associé',
    removeAssociation: 'Retirer l’association',
    addAssociation: 'Ajouter une association',
    answer: 'Réponse',
    answerPlaceholder: 'Écrivez la réponse ici',
    feedbackLabel: 'Retour en cas de mauvaise réponse',
    optional: '(facultatif)',
    feedbackPlaceholder: 'Écrivez une indication pour le joueur qui se trompe',
    feedbackHelp: 'S’il est rempli, il s’affiche quand le joueur se trompe, avant qu’il revoie la scène.',
    fixBefore: 'Corrigez avant de terminer : {list}.',
    finish: 'Terminer la modification',
    deleteMark: 'Supprimer la marque'
  },

  challengeTypes: {
    1: 'Vrai ou faux',
    2: 'Choix multiple',
    3: 'Texte à trous',
    4: 'Association',
    5: 'Réponse courte'
  },

  validation: {
    sceneEmpty: 'la scène ne peut pas être vide',
    challengeEmpty: 'le défi ne peut pas être vide',
    typeMissing: 'le type de défi n’a pas été choisi',
    twoOptions: 'il faut au moins deux options',
    optionsFilled: 'toutes les options doivent être remplies',
    correctMissing: 'la bonne réponse n’a pas été cochée',
    gapMissing: 'placez au moins un mot entre des signes dollar ($) pour indiquer le trou',
    oneAssociation: 'il faut au moins une association',
    associationsFilled: 'toutes les associations doivent être remplies',
    answerEmpty: 'la réponse ne peut pas être vide'
  },

  // licença dos jogos exportados (LICENSE.txt, imsmanifest.xml)
  license: {
    withAuthor: '« {title} », de {author}, est mis à disposition selon les termes de la licence {license}.',
    withoutAuthor: '« {title} » est mis à disposition selon les termes de la licence {license}.',
    engineNotice: 'Moteur du jeu : Tales Ludos (https://talesludos.bcc.unifal-mg.edu.br/), également sous licence CC BY-NC-SA 4.0.',
    fontNotice: 'La police Inter (dossier font/) est distribuée sous la SIL Open Font License 1.1 (font/OFL.txt).'
  },

  files: {
    invalidProject: 'Le fichier n’est pas un projet TalesLudos valide.',
    noProjectJson: 'Le fichier ne contient pas project.json.',
    notProject: 'Le fichier n’est pas un projet TalesLudos.',
    newerVersion: 'Ce projet a été créé avec une version plus récente de TalesLudos.',
    noImage: 'Le projet n’a pas d’image de fond.',
    runtimeFile: 'Impossible de lire le fichier du moteur du jeu : {path}'
  },

  media: {
    drag: 'Faites glisser pour redimensionner',
    left: 'Aligner à gauche',
    center: 'Centrer',
    right: 'Aligner à droite',
    smaller: 'Réduire',
    bigger: 'Agrandir',
    full: 'Pleine largeur',
    remove: 'Supprimer'
  },

  mapInstructions: {
    title: 'Comment créer le jeu',
    body: ({ touch }) => (
      <>
        <h4>Menu</h4>
        <ul className="list-unstyled">
          <li><Icon name="plus-circle" /> <b>Ajouter une marque :</b> cliquez sur l’image pour ajouter une nouvelle marque.</li>
          <li><Icon name="puzzle" /> <b>Modifier une marque :</b> cliquez sur une marque pour modifier sa scène et son défi.</li>
          <li><Icon name="list-ol" /> <b>Voir tous les défis :</b> affiche tous les défis et permet de les réordonner.</li>
          {touch && (
            <li><Icon name="arrows-move" /> <b>Déplacer une marque :</b> touchez la marque, puis sa nouvelle position.</li>
          )}
        </ul>

        <h4>Ajouter une marque</h4>
        <p>
          Cliquez sur le bouton <Icon name="plus-circle" />, puis sur l’endroit de l’image où vous voulez ajouter la
          marque. Les marques sont reliées dans l’ordre de leur création.
        </p>
        <img src={gif('create-mark.gif')} alt="Ajouter une marque" className="img-fluid d-block mx-auto my-2" />

        <h4>Modifier une marque</h4>
        <p>
          Cliquez sur le bouton <Icon name="puzzle" />, puis sur la marque à modifier. La marque sélectionnée devient
          violette.
        </p>
        <img src={gif('edit-mark.gif')} alt="Modifier une marque" className="img-fluid d-block mx-auto my-2" />
        <p>
          Le premier éditeur sert à la <b>scène</b>, avec le contenu lié au défi. Choisissez ensuite le type de défi.
          Il en existe 5 :
        </p>
        <p><b>Vrai ou faux :</b> écrivez l’affirmation et cochez la case en dessous si elle est vraie.</p>
        <p>
          <b>Choix multiple :</b> écrivez la question, ajoutez les options avec <Icon name="plus-circle-fill" /> et
          retirez-les avec <Icon name="trash" />. Cochez la bonne réponse.
        </p>
        <p>
          <b>Texte à trous :</b> écrivez le texte et placez entre des signes dollar les mots que le joueur doit
          compléter. Par exemple : « Le Brésil est un pays $tropical$ et sa capitale est $Brasília$. »
        </p>
        <p>
          <b>Association :</b> écrivez la question et ajoutez les paires : l’élément dans le premier champ,
          l’élément associé dans le second.
        </p>
        <p><b>Réponse courte :</b> écrivez la question et la bonne réponse dans le champ « Réponse ».</p>
        <p>
          Cliquez ensuite sur <b>Terminer la modification</b>. Pour effacer la marque, cliquez sur{' '}
          <b>Supprimer la marque</b>.
        </p>

        <h4>Voir tous les défis</h4>
        <p>
          Affiche la liste des scènes et des défis dans l’ordre du parcours. Utilisez <Icon name="chevron-up" /> et{' '}
          <Icon name="chevron-down" /> pour changer l’ordre ; cliquez sur un élément pour le modifier.
        </p>

        <h4>Déplacer une marque</h4>
        {touch ? (
          <>
            <p>Cliquez sur le bouton <Icon name="arrows-move" />, touchez la marque, puis sa nouvelle position.</p>
            <img src={gif('move-mark-mobile.gif')} alt="Déplacer une marque" className="img-fluid d-block mx-auto my-2" />
          </>
        ) : (
          <>
            <p>Cliquez sur la marque et faites-la glisser vers sa nouvelle position.</p>
            <img src={gif('move-mark.gif')} alt="Déplacer une marque" className="img-fluid d-block mx-auto my-2" />
          </>
        )}
      </>
    )
  }
}
