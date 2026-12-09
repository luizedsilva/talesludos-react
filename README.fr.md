<p align="center">
  <img src="public/images/marca/logo.svg" alt="Tales Ludos" width="220">
</p>

<p align="center"><a href="README.md">Português</a> · <a href="README.en.md">English</a> · <a href="README.es.md">Español</a> · <b>Français</b></p>

# Tales Ludos (React)

Un outil d’auteur pour créer des jeux éducatifs à partir d’une carte : l’auteur choisit une image de fond, y marque
des lieux et, pour chaque lieu, définit une scène (contenu) et un défi. Dans le jeu généré, les lieux deviennent un
**parcours** sur l’image : le joueur termine une étape après l’autre, avec des vies, et la note finale peut être
envoyée à Moodle (paquet SCORM 1.2).

Cette version fonctionne **entièrement dans le navigateur**, sans serveur applicatif, sans base de données et sans
inscription, sur le même modèle qu’eXeLearning en ligne.

**Ouvrir l’outil :** https://talesludos.bcc.unifal-mg.edu.br/

## Langues

L’outil est disponible en **portugais, anglais, espagnol et français**. Utilisez le drapeau en haut à droite (sur la
page d’accueil et dans l’éditeur) pour changer de langue. Votre choix est mémorisé dans le navigateur ; lors de votre
première visite, l’outil suit la langue de votre navigateur.

- Le moteur du jeu (boutons, messages, choix du personnage, note finale) est traduit lui aussi. Un jeu exporté
  utilise la langue de l’outil au moment de l’export.
- Le contenu écrit par l’auteur (titre, scènes, défis) n’est pas traduit.

Pour savoir comment les traductions sont organisées dans le code, voir
[Les langues dans le code](#les-langues-dans-le-code).

## Le nom

En latin, *tales ludos* veut dire « de tels jeux » ou « des jeux comme ça », c’est-à-dire des jeux de ce genre.
*Tales* est le pluriel de *talis*, « tel » ou « de telle nature ». *Ludos* est le pluriel de *ludus* à l’accusatif,
la forme employée pour le complément d’objet d’un verbe. Une phrase comme *tales ludos amo* signifie « j’aime les jeux
comme ça ».

Des sens qui renforcent le nom :

- ***Ludus*** veut aussi dire école et entraînement. Le *ludus litterarius* était l’école des premières lettres, où
  les enfants apprenaient à lire et à écrire. Le *ludus gladiatorius* était le lieu où s’entraînaient les gladiateurs.
- ***Tales*** rappelle *tali*, les osselets d’astragale que les Romains utilisaient comme dés. Jouer avec eux se
  disait *talis ludere*. La ressemblance ne vient pas de la grammaire, mais elle relie le nom à la tradition du jeu.
- En anglais, ***tales*** sont des histoires. Pour qui lit l’anglais, le nom évoque des « histoires jouables », ce
  qui s’accorde avec le rôle du récit dans le cercle magique de Huizinga.

## Tutoriel vidéo

[![Vidéo : comment créer un jeu dans Tales Ludos](public/video/como-criar-um-jogo-fr.jpg)](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4)

*Cliquez sur l’image pour regarder (4min22s).* La vidéo montre, du début à la fin, la construction du jeu « La Nuit
étoilée de Van Gogh » :

1. **Informations du jeu** : titre, auteur (affiché dans la mention de licence), présentation avec une image insérée dans le texte et mise en forme (redimensionnée
   avec la poignée et centrée), le tableau comme image de fond et le domaine de connaissances ;
2. **Carte** : les quatre lieux marqués sur le tableau ;
3. **Scènes et défis**, à choix multiple pour chaque lieu (lieux 2 à 4 en accéléré), avec un **retour en cas de
   mauvaise réponse** aux 1er et 3e lieux ;
4. **Jouer le parcours** : présentation et choix du personnage, scène, défi et **Vérifier** ; le personnage fête la
   bonne réponse et marche jusqu’à l’étape suivante, dont la scène s’ouvre toute seule ; une erreur volontaire rend le
   personnage triste, coûte une vie, affiche le retour écrit par l’auteur puis de nouveau la scène ; à la fin, la note ;
5. **Enregistrer le projet dans un fichier** (`.tlud`) et **Exporter le jeu (.zip)** pour le publier ou l’envoyer dans
   Moodle.

La vidéo n’a pas de son : les explications apparaissent en sous-titres à l’écran. Elle figure aussi sur la page
d’accueil du site, qui affiche la version dans la langue choisie. Chaque version montre l’outil et le jeu dans sa
propre langue :

| Langue    | Vidéo                                                                                                | Durée   |
| --------- | ---------------------------------------------------------------------------------------------------- | ------- |
| Portugais | [como-criar-um-jogo.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo.mp4)       | 4min17s |
| Anglais   | [como-criar-um-jogo-en.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4) | 4min19s |
| Espagnol  | [como-criar-um-jogo-es.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4) | 4min21s |
| Français  | [como-criar-um-jogo-fr.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4) | 4min22s |

### Réenregistrer la vidéo

La vidéo est générée automatiquement par [scripts/video-tutorial/](scripts/video-tutorial/), qui rejoue la
construction du jeu dans Chrome sans interface (headless). Après avoir modifié l’interface, réenregistrez-la pour que
la vidéo reste fidèle au site :

```bash
npm install
scripts/video-tutorial/gravar.sh
```

Nécessite **ffmpeg** et **Google Chrome** (s’il est installé ailleurs, utilisez `CHROME=/chemin/vers/chrome`). Le
script construit le site, le sert avec `vite preview`, enregistre la construction du jeu (environ 5 minutes) et
remplace `public/video/como-criar-um-jogo.mp4` et sa couverture `.jpg` ; avec `OUT_DIR=/autre/dossier`, il écrit
ailleurs. À la fin, il affiche la durée de la vidéo : mettez-la à jour ci-dessus.

Pour les autres langues, utilisez `VIDEO_LANG=en`, `es` ou `fr`, par exemple
`VIDEO_LANG=fr scripts/video-tutorial/gravar.sh` : il enregistre `como-criar-um-jogo-fr.mp4` et la couverture
`-fr.jpg`, avec l’outil et le jeu en français. Le contenu du jeu, les sous-titres et les textes de l’interface servant
à trouver les boutons et les champs dans chaque langue se trouvent dans `TEXTS`, dans `gravar.mjs` ; quand vous
modifiez un texte de l’interface dans `src/i18n` ou dans le moteur du jeu, mettez-le aussi à jour à cet endroit.

- [gravar.mjs](scripts/video-tutorial/gravar.mjs) : le script (textes du jeu, sous-titres, clics et pauses), avec
  `puppeteer-core`. Il enregistre en trois parties ; celle du milieu (scènes et défis des lieux 2 à 4) est accélérée
  3 fois. Il utilise son propre enregistreur (plutôt que `page.screencast()`, qui perd des images quand la page
  s’anime à 60 images par seconde et donnait l’impression que les animations étaient accélérées dans la vidéo).
- [gravar.sh](scripts/video-tutorial/gravar.sh) : construction, serveur, enregistrement, assemblage des parties et
  MP4 final.
- [imagens/](scripts/video-tutorial/imagens/) : le tableau (fond de la carte) et l’image de la présentation.

## Page d’accueil

La page d’accueil (`/`) présente l’outil, dans le style du site d’eXeLearning, avec
l’[identité visuelle](#identité-visuelle) de la marque et sa propre mise en page, sans l’en-tête de l’éditeur.
L’éditeur s’ouvre avec le bouton **TalesLudos en ligne**, qui mène à **Mes jeux** (`/jogos`).

La page comprend :

- une section **hero** violette, avec la composition illustrative de la marque et les boutons **TalesLudos en ligne**
  et **Exemple de jeu** ;
- **Sans inscription** : explique que les jeux sont enregistrés localement, dans le navigateur, sans être envoyés à un
  serveur, et recommande d’enregistrer le fichier `.tlud` comme copie de sauvegarde ;
- **Comment ça marche** (décor → lieux → scènes et défis → export), avec les icônes de la marque ;
- **Personnages** : Cacá, Bibi, João et Léo côte à côte, avec les sprites animés du moteur et des boutons qui
  changent la pose de tous (attend, marche, fait la fête et est triste) ;
- le [tutoriel vidéo](#tutoriel-vidéo) qui montre la construction du jeu « La Nuit étoilée de Van Gogh » ;
- **Pourquoi l’utiliser**, **À propos** (le projet et ses valeurs : collaboration, accueil, diffusion et
  accessibilité), **Le nom** (le sens de *tales ludos*), **Comment citer** (la référence du manuel, avec un bouton
  pour la copier) et l’**Historique** des versions ;
- **Soutien** (CAPES, UNIFAL-MG) et **Développé avec** (React, p5.js).

## Identité visuelle

La mise en page suit le *manuel d’utilisation de la marque* Tales Ludos.

| Couleur | Hex | Usage |
|---|---|---|
| Violet (principale) | `#5A3ABA` | en-tête, hero, titres, boutons principaux, marques sur la carte |
| Orange | `#E57145` | appels à l’action (**TalesLudos en ligne**, **Aperçu**), marque sélectionnée sur la carte |
| Gris | `#E3E3E3` | fonds de section et boutons secondaires, à la place du blanc |

- **Typographie :** Inter (Google Fonts) sur tout le site. Jali Latin n’apparaît que dans la signature (logo).
- **Signature (logo) :** la version préférentielle sur fonds clairs ; la version *fond coloré* (blanc et orange) dans
  l’en-tête violet de l’éditeur ; la version négative (blanche) dans le pied de page.
- **Éléments illustratifs :** icônes cerclées (dialogue, commandes, carte, personnage, numérique, thème) et
  compositions « circuit » en violet, orange et gris.
- **Contraste :** sur les boutons orange, le texte est violet foncé (`#2C1D63`), car le blanc sur orange n’atteint
  pas le contraste minimal pour du texte de petite taille.

Les couleurs sont des variables CSS (`--tl-roxo`, `--tl-laranja`, `--tl-cinza`…) au début de
[src/styles.css](src/styles.css), qui ajuste aussi les variables de Bootstrap (`--bs-primary` etc.). Les fichiers de
la marque se trouvent dans [public/images/marca/](public/images/marca/) :

```
logo.svg                       signature préférentielle (violet et orange)
logo-fundo-colorido.svg        sur fond violet (blanc et orange)
logo-negativo.svg              sur fond violet (tout en blanc)
simbolo.svg                    version réduite (symbole seul), base du favicon
simbolo-fundo-colorido.svg     version réduite sur fond violet
icone-<élément>-<couleur>.webp icônes illustratives (violet et orange)
composicao-<couleur>.webp      compositions de fond (violet, orange et gris)
```

Les SVG ont été extraits des PDF vectoriels du kit ; les icônes et les compositions ont été réduites à partir des PNG
du kit. Pour créer de nouvelles pièces, suivez le manuel : n’appliquez ni ombres, ni contours, ni couleurs hors
palette à la signature, ne la déformez pas et respectez la zone de protection autour d’elle.

## Mode d’emploi

- **Mes jeux** : les projets sont stockés dans le navigateur (IndexedDB). L’éditeur de carte enregistre
  automatiquement.
- **Éditeur de carte** : affiche les lieux comme le parcours du jeu, avec la même ligne pointillée et les étiquettes
  « Départ » et « Arrivée ». Les nœuds sont violets quand le lieu est prêt, gris à bordure rouge tant que le défi
  manque et orange quand ils sont sélectionnés.
- **Éditeur de texte** (présentation, scènes et défis) : les images s’insèrent avec le bouton ou en les faisant
  glisser dans le texte, et les vidéos s’ajoutent avec le bouton vidéo (un lien YouTube, par exemple). Touchez ou
  cliquez sur une image ou une vidéo pour la mettre en forme, à la souris ou du doigt sur un smartphone : faites
  glisser la poignée ronde pour la redimensionner (les vidéos gardent leurs proportions) et utilisez la barre en
  dessous pour aligner à gauche, centrer ou aligner à droite, réduire ou agrandir, passer en pleine largeur ou la
  supprimer. Dans l’éditeur, les vidéos ne se lisent pas (les toucher les sélectionne) ; dans le jeu, elles se lisent
  normalement.
- **Retour en cas de mauvaise réponse** (facultatif) : dans chaque défi, un champ de texte avec une indication pour le
  joueur qui se trompe. S’il est rempli, il s’affiche dans le jeu après l’erreur, avant que le joueur revoie la scène.
- **Enregistrer le projet dans un fichier** : télécharge un fichier `.tlud` (un zip contenant `project.json` et
  l’image de fond). Utilisez-le comme copie de sauvegarde ou pour continuer sur un autre ordinateur, avec
  **Ouvrir un projet**.
- **Aperçu** : ouvre le jeu dans un nouvel onglet (`public/game/preview.html`, qui lit le projet dans IndexedDB).
- **Exporter le jeu (.zip)** : télécharge le jeu terminé (`index.html`, le moteur du jeu, `config/game.js` et
  `imsmanifest.xml`). Décompressez-le et ouvrez `index.html`, publiez-le sur n’importe quel serveur statique ou
  envoyez-le dans Moodle comme paquet SCORM.

> Les projets stockés dans le navigateur sont supprimés si les données du site sont effacées. Enregistrez
> régulièrement le fichier `.tlud`.

## Développement

Nécessite Node.js 18 ou plus récent (le déploiement utilise Node.js 22).

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # construit dist/ (site statique)
npm run preview  # sert dist/ en local
```

`npm run build` produit un site statique. Comme l’application utilise des routes du navigateur (`/jogos/...`), le
serveur doit renvoyer `index.html` pour les chemins inconnus.

### GitHub Pages

Le workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publie le site à chaque push sur `main`
(ou manuellement dans *Actions*). Dans le dépôt, sous **Settings → Pages**, choisissez **Source: GitHub Actions**.
Le sous-chemin (`/<dépôt>/`) est défini par `BASE_PATH` au moment du build, et `404.html` (une copie
d’`index.html`) fait fonctionner les routes `/jogos/...` quand la page est rechargée.

## Structure

```
public/game/          moteur du jeu (parcours) copié dans chaque jeu exporté ; preview.html pour l'aperçu
public/images/        images de l'interface
public/images/marca/  logos, icônes et compositions de l'identité visuelle
public/video/         les tutoriels vidéo de la page d'accueil et leurs couvertures
scripts/video-tutorial/  script qui enregistre les tutoriels vidéo (voir « Réenregistrer la vidéo »)
src/storage/          données, sans dépendance à React :
  db.js               IndexedDB (espace de travail)
  project.js          modèle de projet, domaines de connaissances
  gameModel.js        règles du parcours (marques, scènes, défis, validation)
  files.js            fichier .tlud, paquet .zip du jeu, imsmanifest.xml
  actions.js          enregistrer le fichier, exporter, aperçu
src/components/       en-tête de l'éditeur, canevas de la carte (p5), éditeur de texte (Quill), éditeur de scène et de défi
  quillMediaResize.js module Quill qui redimensionne et aligne images et vidéos (Pointer Events : souris et tactile)
src/i18n/             langues : index.jsx (useI18n, translate) et un dictionnaire par langue (pt, en, es, fr)
src/pages/            écrans : page d'accueil (Home.jsx), liste, formulaire des informations du jeu, détails, éditeur de carte
src/styles.css        thème de la marque (variables --tl-*), styles de l'éditeur et de la page d'accueil (classes .landing-*)
```

### Les langues dans le code

L’outil est en portugais, anglais, espagnol et français. Le drapeau en haut à droite (page d’accueil et éditeur)
change la langue ; le choix est conservé dans `localStorage` (`talesludos-idioma`) et, lors de la première visite,
vient de la langue du navigateur.

- Les textes se trouvent dans [src/i18n/](src/i18n/), un fichier par langue avec les mêmes clés (`pt.jsx` est la
  référence). Dans les composants, utilisez `const { t } = useI18n()` ; en dehors, `translate()`.
- Le moteur du jeu a son propre dictionnaire (`TEXTOS` dans `public/game/js/jogo.js`). Le jeu exporté utilise la
  langue de l’outil au moment de l’export (`idioma` dans `config/game.js`) ; l’aperçu et l’exemple de jeu utilisent la
  langue choisie dans l’outil.
- Le contenu écrit par l’auteur (titre, scènes, défis) n’est pas traduit.

### Moteur du jeu (parcours)

Le jeu exporté (et l’aperçu de l’éditeur) utilise le moteur de [public/game/](public/game/), en HTML, CSS et
JavaScript purs, sans dépendances, avec l’identité visuelle de la marque :

- **Parcours sur la carte** : les lieux restent là où l’auteur les a marqués sur l’image et deviennent les étapes du
  parcours : terminées (✓), en cours (orange, qui pulse, avec la bulle « Commencer ») et verrouillées (cadenas). Le
  chemin déjà parcouru devient orange.
- **Choix du personnage** : sur l’écran de présentation, avant de commencer, le joueur choisit qui fera le
  parcours : **Cacá**, **Bibi**, **João** ou **Léo** (le bouton **Commencer le parcours** n’est activé qu’après le
  choix ; les flèches du clavier fonctionnent aussi). Le choix s’applique à la carte et aux réactions, et il est
  enregistré avec la progression dans SCORM. Les sprites se trouvent dans `media/personagens/<id>/` (`idle`, `walk`,
  `alegre` et `triste`, 8 images de 240 × 181 px).
- **Personnage qui marche** : après chaque bonne réponse, le personnage marche jusqu’à l’étape suivante à vitesse
  constante (les trajets plus longs prennent plus de temps, de 0,9 s à 3,2 s), en accélérant au départ et en
  ralentissant à l’arrivée. L’image du sprite suit la distance parcourue, pour que les pieds ne « glissent »
  pas, et le personnage se retourne sans à-coups. À l’arrivée, la scène de la nouvelle étape s’ouvre toute seule.
- **Leçon par étape** : la scène puis le défi, en plein écran, avec une barre de progression, un bouton **Vérifier** et
  un bandeau de résultat (violet en cas de bonne réponse, orange en cas d’erreur). Les étapes sans scène passent
  directement au défi.
- **Réaction au résultat** : après **Vérifier**, le personnage apparaît à la place de la leçon et réagit à la
  réponse :
  - **bonne réponse** : il saute de joie, les bras levés, entouré d’étoiles colorées, avec une phrase comme
    « Très bien ! » ou « Bravo ! » ; après environ 2,4 s, le personnage marche jusqu’à l’étape suivante ;
  - **mauvaise réponse** : il devient triste, s’assoit et pleure (la séquence est jouée une fois, puis seuls les
    pleurs se répètent), avec « Pas cette fois… » ; après environ 2,8 s, la scène de l’étape s’affiche de nouveau (ou
    le défi, s’il n’y a pas de scène). Si l’auteur a écrit un **retour en cas de mauvaise réponse** dans le défi, il
    apparaît d’abord, sur son propre écran, et le jeu attend que le joueur choisisse **Revoir la scène** ou
    **Réessayer**.

  Une petite barre sur le bouton principal indique le temps restant avant que le jeu avance tout seul ; cliquer dessus
  évite l’attente. Les réactions utilisent les sprites `alegre.png` et `triste.png` du personnage choisi.
- **Vies** : 3 cœurs. Chaque erreur coûte une vie ; pendant que le personnage est triste, le joueur peut revenir
  directement au défi avec **Réessayer**. Quand il n’a plus de vies, le jeu attend un clic sur **Revoir la scène** :
  le joueur relit la scène et reçoit de nouvelles vies. Dans les défis à trous et d’association, les bonnes réponses
  restent verrouillées.
- **Note** : `100 × (1 − erreurs / étapes)`, au minimum 0, comme dans les versions précédentes.
- **SCORM 1.2** ([js/scorm.js](public/game/js/scorm.js)) : dans Moodle, le jeu envoie `cmi.core.score.raw` (0 à 100)
  et `lesson_status = completed` à la fin, et stocke la progression dans `cmi.suspend_data` pour que l’élève puisse
  reprendre là où il s’était arrêté. En dehors d’un LMS, rien n’est envoyé.
  **Dans Moodle, réglez la Note maximale de l’activité SCORM sur 100.** Avec les méthodes d’évaluation habituelles,
  Moodle utilise la note reçue (0 à 100) sans la convertir : avec une Note maximale de 10, 75 % de bonnes réponses
  s’afficheraient comme 750 %. Pour des notes sur 10, gardez l’activité sur 100 et faites la conversion dans le
  carnet de notes. L’outil le rappelle au moment de l’export.
- **Adaptatif et accessible** : fonctionne sur smartphone, au clavier (Entrée vérifie, Échap revient au parcours) et
  avec les lecteurs d’écran ; respecte l’option « réduire les animations » (le personnage atteint l’étape suivante sans
  marcher et les réactions restent immobiles).

```
public/game/js/jogo.js       moteur (parcours, leçons, vies, fin du jeu)
public/game/js/scorm.js      communication avec le LMS (SCORM 1.2)
public/game/css/jogo.css     styles aux couleurs de la marque
public/game/font/            Inter (woff2) et sa licence OFL, pour fonctionner hors ligne
public/game/media/           symbole de la marque et, dans personagens/<id>/ (caca, bibi, joao, leo), les sprites
                             de chaque personnage : idle.png (debout), walk.png (marche), alegre.png et triste.png
                             (réactions), tous de 8 images de 240 × 181 px avec le personnage centré
public/game/index.html       exemple de jeu (« La Nuit étoilée de Van Gogh », dans la langue du site)
public/game/preview.html     aperçu de l'éditeur (lit le projet dans IndexedDB)
```

### Format du jeu

Le moteur attend, dans `config/game.js`, un objet `game` avec `title`, `introduce`, `marks.coords` (fractions 0..1
de la zone de la carte, aux proportions 700×500), des `links` séquentiels (marque k → k+1) et des
`scenes`/`challenges` liés à la marque par `id`. Types de défi : 1 vrai ou faux, 2 choix multiple, 3 texte à trous
(mots entre `$`), 4 association, 5 réponse courte. Le champ facultatif `feedback` (texte) est montré au joueur après
une mauvaise réponse. Le champ facultatif `idioma` (`pt`, `en`, `es` ou `fr`) définit la langue des textes du moteur.
Le champ facultatif `author` contient l’auteur ou les auteurs du jeu, affichés dans la mention de licence.

Les fichiers `.tlud` sont compatibles avec ceux de la version Vue à stockage local, et le format de `config/game.js`
est le même que dans les versions précédentes : les anciens jeux fonctionnent avec le nouveau moteur (les défis sans
`type` sont traités comme vrai ou faux).

## Licence

[![CC BY-NC-SA 4.0](public/images/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Tales Ludos est distribué selon les termes de la licence **Creative Commons Attribution - Pas d’Utilisation
Commerciale - Partage dans les Mêmes Conditions 4.0 International** ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)) : vous pouvez le
copier, l’adapter et le redistribuer, en citant l’auteur, à des fins non commerciales et en gardant la même licence
pour les adaptations. Le texte complet se trouve dans [LICENSE](LICENSE).

Les **jeux créés avec Tales Ludos** sont eux aussi publiés sous CC BY-NC-SA 4.0 :

- dans les informations du jeu, le champ facultatif **Auteur(s)** crédite la personne qui a créé le jeu ;
- les écrans de présentation et de fin du jeu affichent la mention de licence, avec le badge CC, le titre, l’auteur et
  le lien vers la licence dans la langue du jeu ;
- le paquet exporté contient un `LICENSE.txt` (la mention et le texte juridique complet), `<link rel="license">` et
  `<meta name="author">` dans `index.html`, et la licence dans les métadonnées de `imsmanifest.xml` (SCORM).

Exceptions : la police Inter (`public/game/font/`) est distribuée sous la SIL Open Font License 1.1, et les
dépendances npm gardent leurs propres licences.

## Comment citer

SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães. **Manual do Tales Ludos**: uma ferramenta online
para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025. DOI:
https://doi.org/10.31560/pimentacultural/978-85-7221-391-2

(Le manuel est un livre en portugais.)

## Étudiants contributeurs

Étudiants de l'UNIFAL-MG qui ont participé au développement de Tales Ludos :

- **Daniel da Costa Lima** et **Renan Magalhães Lage** : coauteurs du [manuel de Tales Ludos](https://doi.org/10.31560/pimentacultural/978-85-7221-391-2) et
  responsables du cours sur l'outil dans Moodle.
- **Eduardo Guerreiro Rocha** : mémoire de fin d'études (TCC) en informatique, *Reengenharia de um sistema web educacional: migração para arquitetura REST com padrão repository e node.js*
  ([dépôt institutionnel de l'UNIFAL-MG](https://repositorio.unifal-mg.edu.br/items/8a401bc1-626f-4746-b139-66a285c7c99e)).
- **Isabelle Sgrignero** et **Jasmine G. França** : mémoire de fin d'études (TCC, 2024) en informatique, *Aprimorando a experiência de aplicação de um sistema de elaboração de jogos educacionais online: inovação em ferramentas e recursos interativos*
  ([PDF](https://www.unifal-mg.edu.br/dcc/wp-content/uploads/sites/221/2024/10/TCC_IsabelleJasmine.pdf)).

## Conception et contact

Projet conçu par le **Prof. Luiz Eduardo da Silva** (UNIFAL-MG).

Contact : [talesludos@gmail.com](mailto:talesludos@gmail.com)
