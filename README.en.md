<p align="center">
  <img src="public/images/marca/logo.svg" alt="Tales Ludos" width="220">
</p>

<p align="center"><a href="README.md">Português</a> · <b>English</b> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a></p>

# Tales Ludos (React)

An authoring tool for map-based educational games: authors choose a background image, mark places on it and, for
each place, define a scene (content) and a challenge. In the generated game, the places become a **trail** over the
image: players complete one place at a time, with lives, and the final score can be sent to Moodle (SCORM 1.2
package).

This version runs **entirely in the browser**, with no backend, database or sign-up, following the same model as
eXeLearning online.

**Open it:** https://talesludos.bcc.unifal-mg.edu.br/

## Languages

The tool is available in **Portuguese, English, Spanish and French**. Use the flag in the top-right corner (on the
home page and in the editor) to switch languages. Your choice is remembered in the browser; on your first visit, the
tool follows your browser's language.

- The game engine (buttons, messages, character selection, final score) is translated too. An exported game uses
  the language the tool was set to when it was exported.
- Content written by the author (title, scenes, challenges) is not translated.

For how translations are organised in the code, see [Languages in the code](#languages-in-the-code).

## The name

In Latin, *tales ludos* means "such games" or "games like these", that is, games of this kind. *Tales* is the plural
of *talis*, "such" or "of such a nature". *Ludos* is the plural of *ludus* in the accusative case, the form used for
the object of a verb. A sentence such as *tales ludos amo* means "I love games like these".

Meanings that strengthen the name:

- ***Ludus*** also means school and training. The *ludus litterarius* was the school where children learned to read
  and write. The *ludus gladiatorius* was where gladiators trained.
- ***Tales*** recalls *tali*, the small knucklebones the Romans used as dice. Playing with them was called *talis
  ludere*. The likeness is not grammatical, but it ties the name to the tradition of play.
- In English, ***tales*** are stories. To English readers, the name suggests "playable stories", which fits the role
  of narrative in Huizinga's magic circle.

## Tutorial video

[![Video: how to create a game in Tales Ludos](public/video/como-criar-um-jogo-en.jpg)](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4)

*Click the image to watch (4min19s).* The video shows, from start to finish, how the game "Van Gogh's Starry Night"
is built:

1. **Game details**: title, author (shown in the licence notice), an introduction with an image inserted into the text and formatted (resized with the
   handle and centred), the painting as the background image and the field of knowledge;
2. **Map**: the four places marked on the painting;
3. **Scenes and challenges**, multiple choice at each place (places 2 to 4 sped up), with **feedback for a wrong
   answer** at the 1st and 3rd places;
4. **Playing the trail**: introduction and character selection, scene, challenge and **Check**; the character
   celebrates the right answer and walks to the next stop, whose scene opens on its own; a deliberate mistake makes
   the character sad, costs a life, shows the author's feedback and then the scene again; at the end, the score;
5. **Save project to file** (`.tlud`) and **Export game (.zip)** to publish it or upload it to Moodle.

The video has no audio: explanations appear as on-screen captions. It is also on the site's home page, which shows
the version in the selected language. Each version shows the tool and the game in its own language:

| Language   | Video                                                                                                | Length  |
| ---------- | ---------------------------------------------------------------------------------------------------- | ------- |
| Portuguese | [como-criar-um-jogo.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo.mp4)       | 4min17s |
| English    | [como-criar-um-jogo-en.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4) | 4min19s |
| Spanish    | [como-criar-um-jogo-es.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4) | 4min21s |
| French     | [como-criar-um-jogo-fr.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4) | 4min22s |

### Re-recording the video

The video is generated automatically by [scripts/video-tutorial/](scripts/video-tutorial/), which replays the
building of the game in headless Chrome. After changing the interface, re-record it so the video stays faithful to
the site:

```bash
npm install
scripts/video-tutorial/gravar.sh
```

Requires **ffmpeg** and **Google Chrome** (if it is elsewhere, use `CHROME=/path/to/chrome`). The script builds the
site, serves it with `vite preview`, records the game being built (about 5 minutes) and overwrites
`public/video/como-criar-um-jogo.mp4` and its `.jpg` cover; with `OUT_DIR=/other/folder`, it writes elsewhere. At the
end, it prints the video's length: update it above.

For the other languages, use `VIDEO_LANG=en`, `es` or `fr`, for example `VIDEO_LANG=en scripts/video-tutorial/gravar.sh`:
it records `como-criar-um-jogo-en.mp4` and the `-en.jpg` cover, with the tool and the game in English. The game
content, the captions and the interface texts used to find buttons and fields in each language are in `TEXTS`, in
`gravar.mjs`; when you change an interface text in `src/i18n` or in the game engine, update it there as well.

- [gravar.mjs](scripts/video-tutorial/gravar.mjs): the script (game texts, captions, clicks and pauses), using
  `puppeteer-core`. It records in three parts; the middle one (scenes and challenges for places 2 to 4) is sped up
  3x. It uses its own recorder (rather than `page.screencast()`, which drops frames when the page animates at 60
  frames per second and made the animations look sped up in the video).
- [gravar.sh](scripts/video-tutorial/gravar.sh): build, server, recording, joining the parts and the final MP4.
- [imagens/](scripts/video-tutorial/imagens/): the painting (map background) and the introduction image.

## Home page

The home page (`/`) presents the tool, in the style of the eXeLearning website, with the brand's
[visual identity](#visual-identity) and its own layout, without the editor's header. The editor is opened with the
**TalesLudos online** button, which leads to **My games** (`/jogos`).

The page includes:

- a purple **hero** section, with the brand's illustrative composition and the **TalesLudos online** and
  **Sample game** buttons;
- **No account needed**: explains that games are saved locally, in the browser, without being sent to a server, and
  recommends saving the `.tlud` file as a backup;
- **How it works** (setting → places → scenes and challenges → export), with the brand icons;
- **Characters**: Cacá, Bibi, João and Léo side by side, with the engine's animated sprites and buttons that switch
  everyone's pose (waiting, walking, celebrating and sad);
- the [tutorial video](#tutorial-video) showing how the game "Van Gogh's Starry Night" is built;
- **Why use it**, **About** (the project and its values: collaboration, welcoming, dissemination and accessibility),
  **The name** (the meaning of *tales ludos*), **How to cite** (the manual's reference, with a copy button) and the
  **History** of the versions;
- **Support** (CAPES, UNIFAL-MG) and **Built with** (React, p5.js).

## Visual identity

The layout follows the Tales Ludos *brand usage manual*.

| Colour | Hex | Use |
|---|---|---|
| Purple (main) | `#5A3ABA` | header, hero, headings, main buttons, marks on the map |
| Orange | `#E57145` | calls to action (**TalesLudos online**, **Preview**), selected mark on the map |
| Grey | `#E3E3E3` | section backgrounds and secondary buttons, instead of white |

- **Typography:** Inter (Google Fonts) across the whole site. Jali Latin appears only in the signature (logo).
- **Signature (logo):** the preferred version on light backgrounds; the *coloured background* version (white and
  orange) in the editor's purple header; the negative (white) version in the footer.
- **Illustrative elements:** circled icons (dialogue, controls, map, character, digital, theme) and "circuit"
  compositions in purple, orange and grey.
- **Contrast:** on orange buttons the text is dark purple (`#2C1D63`), since white on orange does not reach the minimum
  contrast for small text.

The colours are CSS variables (`--tl-roxo`, `--tl-laranja`, `--tl-cinza`…) at the top of
[src/styles.css](src/styles.css), which also adjusts the Bootstrap variables (`--bs-primary` etc.). The brand files
are in [public/images/marca/](public/images/marca/):

```
logo.svg                       preferred signature (purple and orange)
logo-fundo-colorido.svg        on a purple background (white and orange)
logo-negativo.svg              on a purple background (all white)
simbolo.svg                    reduced version (symbol only), basis of the favicon
simbolo-fundo-colorido.svg     reduced version on a purple background
icone-<element>-<colour>.webp  illustrative icons (purple and orange)
composicao-<colour>.webp       background compositions (purple, orange and grey)
```

The SVGs were extracted from the kit's vector PDFs; the icons and compositions were downscaled from the kit's PNGs.
When creating new pieces, follow the manual: do not apply shadows, outlines or off-palette colours to the signature,
do not distort it and respect the clear space around it.

## How to use

- **My games**: projects are stored in the browser (IndexedDB). The map editor saves automatically.
- **Map editor**: shows the places as the game's trail, with the same dotted line and the "Start" and "End" labels.
  Nodes are purple when the place is ready, grey with a red border while the challenge is missing and orange when
  selected.
- **Text editor** (introduction, scenes and challenges): images can be inserted with the button or dragged into the
  text, and videos are added with the video button (a YouTube link, for example). Tap or click an image or video to
  format it, with a mouse or with your finger on a phone: drag the round handle to resize it (videos keep their
  aspect ratio) and use the bar below it to align left, centre or right, make it smaller or bigger, use the full
  width or delete it. In the editor, videos do not play (tapping selects them); in the game they play normally.
- **Feedback for a wrong answer** (optional): in each challenge, a text field with guidance for players who get it
  wrong. If filled in, it appears in the game after the mistake, before the player reviews the scene.
- **Save project to file**: downloads a `.tlud` file (a zip with `project.json` and the background image). Use it as a
  backup or to continue on another computer, with **Open project**.
- **Preview**: opens the game in a new tab (`public/game/preview.html`, which reads the project from IndexedDB).
- **Export game (.zip)**: downloads the finished game (`index.html`, the game engine, `config/game.js` and
  `imsmanifest.xml`). Unzip it and open `index.html`, publish it on any static server or upload it to Moodle as SCORM.

> Projects stored in the browser are deleted if the site's data is cleared. Save the `.tlud` file regularly.

## Development

Requires Node.js 18 or later (the deployment uses Node.js 22).

```bash
npm install
npm run dev      # development server (http://localhost:5173)
npm run build    # builds dist/ (static site)
npm run preview  # serves dist/ locally
```

`npm run build` produces a static site. Since the app uses browser routes (`/jogos/...`), the server must return
`index.html` for unknown paths.

### GitHub Pages

The [.github/workflows/deploy.yml](.github/workflows/deploy.yml) workflow publishes the site on every push to `main`
(or manually under *Actions*). In the repository, under **Settings → Pages**, choose **Source: GitHub Actions**.
The subpath (`/<repository>/`) is set by `BASE_PATH` at build time, and `404.html` (a copy of `index.html`) makes the
`/jogos/...` routes work when the page is reloaded.

## Structure

```
public/game/          game engine (trail) copied into every exported game; preview.html for previewing
public/images/        interface images
public/images/marca/  logos, icons and compositions of the visual identity
public/video/         the home page's tutorial videos and their covers
scripts/video-tutorial/  script that records the tutorial videos (see "Re-recording the video")
src/storage/          data, with no dependency on React:
  db.js               IndexedDB (workspace)
  project.js          project model, fields of knowledge
  gameModel.js        route rules (marks, scenes, challenges, validation)
  files.js            .tlud file, game .zip package, imsmanifest.xml
  actions.js          save file, export, preview
src/components/       editor header, map canvas (p5), text editor (Quill), scene and challenge editor
  quillMediaResize.js Quill module that resizes and aligns images and videos (Pointer Events: mouse and touch)
src/i18n/             languages: index.jsx (useI18n, translate) and one dictionary per language (pt, en, es, fr)
src/pages/            screens: home page (Home.jsx), list, game details form, details, map editor
src/styles.css        brand theme (--tl-* variables), editor and home page styles (.landing-* classes)
```

### Languages in the code

The tool is in Portuguese, English, Spanish and French. The flag in the top-right corner (home page and editor)
switches the language; the choice is kept in `localStorage` (`talesludos-idioma`) and, on the first visit, comes
from the browser's language.

- Texts are in [src/i18n/](src/i18n/), one file per language with the same keys (`pt.jsx` is the reference).
  In components use `const { t } = useI18n()`; outside them, `translate()`.
- The game engine has its own dictionary (`TEXTOS` in `public/game/js/jogo.js`). The exported game uses the tool's
  language at the time of export (`idioma` in `config/game.js`); the preview and the sample game use the language
  selected in the tool.
- Content written by the author (title, scenes, challenges) is not translated.

### Game engine (trail)

The exported game (and the editor's preview) uses the engine in [public/game/](public/game/), in plain HTML, CSS and
JavaScript, with no dependencies, and the brand's visual identity:

- **Trail over the map**: places stay where the author marked them on the image and become trail nodes: completed
  (✓), current (orange, pulsing, with the "Start" balloon) and locked (padlock). The path already travelled turns
  orange.
- **Character selection**: on the introduction screen, before starting, the player chooses who will walk the trail:
  **Cacá**, **Bibi**, **João** or **Léo** (the start button is enabled only after choosing; the keyboard arrow keys
  work too). The choice applies to the map and to the reactions, and is saved with the progress in SCORM.
  The sprites are in `media/personagens/<id>/` (`idle`, `walk`, `alegre` and `triste`, 8 frames of 240 × 181 px).
- **Walking character**: after each right answer, the character walks to the next place at constant speed (longer
  stretches take more time, from 0.9 s to 3.2 s), easing out at the start and in at the end. The sprite frame follows
  the distance travelled, so the feet do not "slide", and the character turns without jumps. On arrival, the new
  place's scene opens on its own.
- **Lesson per place**: the scene and then the challenge, full screen, with a progress bar, a **Check** button and a
  result strip (purple when right, orange when wrong). Places without a scene go straight to the challenge.
- **Reaction to the result**: after **Check**, the character appears in place of the lesson, reacting to the answer:
  - **right**: jumps for joy, arms up, with colourful stars around, and a phrase such as "Well done!" or "Great
    job!"; after about 2.4 s, the character walks to the next place;
  - **wrong**: looks sad, sits down and cries (the sequence plays once and then only the crying repeats), with "Not
    this time…"; after about 2.8 s, the place's scene is shown again (or the challenge, if there is no scene). If the
    author wrote **feedback for a wrong answer** in the challenge, it appears first, on its own screen, and the game
    waits for the player to choose **Review the scene** or **Try again**.

  A small bar on the main button shows the time until the game moves on by itself; clicking it skips the wait. The
  reactions use the chosen character's `alegre.png` and `triste.png` sprites.
- **Lives**: 3 hearts. Each mistake costs a life; while the character is sad, the player can go straight to the
  challenge with **Try again**. With no lives left, the game waits for a click on **Review the scene**, and the player
  rereads the scene and gets new lives. In fill-in-the-blank and matching challenges, right answers stay locked.
- **Score**: `100 × (1 − mistakes / places)`, at least 0, as in previous versions.
- **SCORM 1.2** ([js/scorm.js](public/game/js/scorm.js)): inside Moodle, the game sends `cmi.core.score.raw` (0 to
  100) and `lesson_status = completed` when it ends, and stores progress in `cmi.suspend_data` so the student can
  continue where they left off. Outside an LMS, nothing is sent.
  **In Moodle, set the SCORM activity's Maximum grade to 100.** With the usual grading methods, Moodle uses the score
  it receives (0 to 100) without converting it: with a Maximum grade of 10, 75% correct would show as 750%. For grades
  from 0 to 10, keep the activity at 100 and do the conversion in the gradebook. The tool reminds you of this when
  exporting.
- **Responsive and accessible**: works on phones, with the keyboard (Enter checks, Esc goes back to the trail) and
  with screen readers; respects "reduce motion" (the character reaches the next place without walking and the
  reactions stay still).

```
public/game/js/jogo.js       engine (trail, lessons, lives, end of game)
public/game/js/scorm.js      communication with the LMS (SCORM 1.2)
public/game/css/jogo.css     styles with the brand colours
public/game/font/            Inter (woff2) and its OFL licence, to work offline
public/game/media/           brand symbol and, in personagens/<id>/ (caca, bibi, joao, leo), each character's
                             sprites: idle.png (standing), walk.png (walking), alegre.png and triste.png
                             (reactions), all with 8 frames of 240 × 181 px and the character centred
public/game/index.html       sample game ("Van Gogh's Starry Night", in the site language)
public/game/preview.html     editor preview (reads the project from IndexedDB)
```

### Game format

The engine expects, in `config/game.js`, a `game` object with `title`, `introduce`, `marks.coords` (fractions 0..1
of the map area, which has a 700×500 aspect ratio), sequential `links` (mark k → k+1) and `scenes`/`challenges`
linked to the mark by `id`. Challenge types: 1 true or false, 2 multiple choice, 3 fill in the blank (words between
`$`), 4 matching, 5 short answer. The optional `feedback` field (text) is shown to the player after a wrong answer.
The optional `idioma` field (`pt`, `en`, `es` or `fr`) sets the language of the engine's texts.
The optional `author` field holds the game's author(s), shown in the licence notice.

`.tlud` files are compatible with those of the Vue version with local storage, and the `config/game.js` format is the
same as in previous versions: old games run on the new engine (challenges without a `type` are treated as true or
false).

## Licence

[![CC BY-NC-SA 4.0](public/images/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Tales Ludos is distributed under the **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International**
licence ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)): you may copy, adapt and redistribute it, giving credit, for non-commercial
purposes and keeping the same licence for adaptations. The full text is in [LICENSE](LICENSE).

**Games created with Tales Ludos** are also released under CC BY-NC-SA 4.0:

- in the game details, the optional **Author(s)** field credits the person who created the game;
- the game's introduction and final screens show the licence notice, with the CC badge, the title, the author and a
  link to the licence in the game's language;
- the exported package includes a `LICENSE.txt` (the notice and the full legal text), `<link rel="license">` and
  `<meta name="author">` in `index.html`, and the licence in the `imsmanifest.xml` metadata (SCORM).

Exceptions: the Inter font (`public/game/font/`) is distributed under the SIL Open Font License 1.1, and npm
dependencies keep their own licences.

## How to cite

SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães. **Manual do Tales Ludos**: uma ferramenta online
para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025. DOI:
https://doi.org/10.31560/pimentacultural/978-85-7221-391-2

(The manual is a book in Portuguese.)

## Student contributors

UNIFAL-MG students who worked on the development of Tales Ludos:

- **Daniel da Costa Lima** and **Renan Magalhães Lage**: co-authors of the [Tales Ludos manual](https://doi.org/10.31560/pimentacultural/978-85-7221-391-2) and ran the
  Moodle course on the tool.
- **Eduardo Guerreiro Rocha**: Computer Science final project (TCC), *Reengenharia de um sistema web educacional: migração para arquitetura REST com padrão repository e node.js*
  ([UNIFAL-MG Institutional Repository](https://repositorio.unifal-mg.edu.br/items/8a401bc1-626f-4746-b139-66a285c7c99e)).
- **Isabelle Sgrignero** and **Jasmine G. França**: Computer Science final project (TCC, 2024), *Aprimorando a experiência de aplicação de um sistema de elaboração de jogos educacionais online: inovação em ferramentas e recursos interativos*
  ([PDF](https://www.unifal-mg.edu.br/dcc/wp-content/uploads/sites/221/2024/10/TCC_IsabelleJasmine.pdf)).

## Creator and contact

Project conceived by **Prof. Luiz Eduardo da Silva** (UNIFAL-MG).

Contact: [talesludos@gmail.com](mailto:talesludos@gmail.com)
