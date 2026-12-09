<p align="center">
  <img src="public/images/marca/logo.svg" alt="Tales Ludos" width="220">
</p>

<p align="center"><a href="README.md">Português</a> · <a href="README.en.md">English</a> · <b>Español</b> · <a href="README.fr.md">Français</a></p>

# Tales Ludos (React)

Herramienta de autoría de juegos educativos basados en un mapa: el autor elige una imagen de fondo, marca lugares en
ella y, para cada lugar, define una escena (contenido) y un desafío. En el juego generado, los lugares forman un
**sendero** sobre la imagen: el jugador completa una parada cada vez, con vidas, y la nota final puede enviarse a
Moodle (paquete SCORM 1.2).

Esta versión funciona **por completo en el navegador**, sin backend, base de datos ni registro, siguiendo el mismo
modelo que eXeLearning online.

**Ábrelo:** https://talesludos.bcc.unifal-mg.edu.br/

## Idiomas

La herramienta está disponible en **portugués, inglés, español y francés**. Usa la bandera de la esquina superior
derecha (en la página de inicio y en el editor) para cambiar de idioma. Tu elección se recuerda en el navegador; en la
primera visita, la herramienta sigue el idioma del navegador.

- El motor del juego (botones, mensajes, elección de personaje, nota final) también está traducido. Un juego exportado
  usa el idioma que tenía la herramienta en el momento de la exportación.
- El contenido escrito por el autor (título, escenas, desafíos) no se traduce.

Para ver cómo se organizan las traducciones en el código, consulta [Idiomas en el código](#idiomas-en-el-código).

## El nombre

En latín, *tales ludos* quiere decir "tales juegos" o "juegos así", es decir, juegos de este tipo. *Tales* es el
plural de *talis*, "tal" o "de tal naturaleza". *Ludos* es el plural de *ludus* en caso acusativo, la forma usada para
el objeto de un verbo. Una frase como *tales ludos amo* significa "amo juegos así".

Significados que refuerzan el nombre:

- ***Ludus*** también significa escuela y entrenamiento. El *ludus litterarius* era la escuela de las primeras letras.
  El *ludus gladiatorius* era el lugar donde entrenaban los gladiadores.
- ***Tales*** recuerda a *tali*, los huesecillos de astrágalo que los romanos usaban como dados. Jugar con ellos era
  *talis ludere*. El parecido no viene de la gramática, pero une el nombre a la tradición del juego.
- En inglés, ***tales*** son historias. Para quien lee en inglés, el nombre sugiere "historias jugables", lo que
  encaja con el papel de la narrativa en el círculo mágico de Huizinga.

## Vídeo tutorial

[![Vídeo: cómo crear un juego en Tales Ludos](public/video/como-criar-um-jogo-es.jpg)](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4)

*Haz clic en la imagen para verlo (4min21s).* El vídeo muestra, de principio a fin, cómo se construye el juego "La
noche estrellada de Van Gogh":

1. **Datos del juego**: título, autor (que aparece en el aviso de licencia), una presentación con una imagen insertada en el texto y formateada (redimensionada con
   el tirador y centrada), la pintura como imagen de fondo y el área de conocimiento;
2. **Mapa**: los cuatro lugares marcados en la pintura;
3. **Escenas y desafíos**, de opción múltiple en cada lugar (lugares 2 a 4 acelerados), con **retroalimentación para
   respuesta incorrecta** en el 1.º y el 3.er lugar;
4. **Jugar el sendero**: presentación y elección de personaje, escena, desafío y **Comprobar**; el personaje celebra
   el acierto y camina hasta la siguiente parada, cuya escena se abre sola; un error intencionado pone triste al
   personaje, cuesta una vida, muestra la retroalimentación del autor y después otra vez la escena; al final, la nota;
5. **Guardar proyecto en archivo** (`.tlud`) y **Exportar juego (.zip)** para publicarlo o subirlo a Moodle.

El vídeo no tiene audio: las explicaciones aparecen como subtítulos en pantalla. También está en la página de inicio
del sitio, que muestra la versión del idioma seleccionado. Cada versión muestra la herramienta y el juego en su propio
idioma:

| Idioma    | Vídeo                                                                                                | Duración |
| --------- | ---------------------------------------------------------------------------------------------------- | -------- |
| Portugués | [como-criar-um-jogo.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo.mp4)       | 4min17s  |
| Inglés    | [como-criar-um-jogo-en.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4) | 4min19s  |
| Español   | [como-criar-um-jogo-es.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4) | 4min21s  |
| Francés   | [como-criar-um-jogo-fr.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4) | 4min22s  |

### Volver a grabar el vídeo

El vídeo se genera automáticamente con [scripts/video-tutorial/](scripts/video-tutorial/), que reproduce la
construcción del juego en Chrome sin interfaz (headless). Después de cambiar la interfaz, vuelve a grabarlo para que
el vídeo siga siendo fiel al sitio:

```bash
npm install
scripts/video-tutorial/gravar.sh
```

Requiere **ffmpeg** y **Google Chrome** (si está en otro lugar, usa `CHROME=/ruta/a/chrome`). El script compila el
sitio, lo sirve con `vite preview`, graba la construcción del juego (unos 5 minutos) y sobrescribe
`public/video/como-criar-um-jogo.mp4` y su portada `.jpg`; con `OUT_DIR=/otra/carpeta`, escribe en otro lugar. Al
final, muestra la duración del vídeo: actualízala arriba.

Para los otros idiomas, usa `VIDEO_LANG=en`, `es` o `fr`, por ejemplo `VIDEO_LANG=es scripts/video-tutorial/gravar.sh`:
graba `como-criar-um-jogo-es.mp4` y la portada `-es.jpg`, con la herramienta y el juego en español. El contenido del
juego, los subtítulos y los textos de la interfaz usados para encontrar botones y campos en cada idioma están en
`TEXTS`, en `gravar.mjs`; cuando cambies un texto de la interfaz en `src/i18n` o en el motor del juego, actualízalo
también allí.

- [gravar.mjs](scripts/video-tutorial/gravar.mjs): el script (textos del juego, subtítulos, clics y pausas), con
  `puppeteer-core`. Graba en tres partes; la del medio (escenas y desafíos de los lugares 2 a 4) se acelera 3 veces.
  Usa su propio grabador (en lugar de `page.screencast()`, que pierde fotogramas cuando la página se anima a 60
  fotogramas por segundo y hacía que las animaciones parecieran aceleradas en el vídeo).
- [gravar.sh](scripts/video-tutorial/gravar.sh): compilación, servidor, grabación, unión de las partes y MP4 final.
- [imagens/](scripts/video-tutorial/imagens/): la pintura (fondo del mapa) y la imagen de la presentación.

## Página de inicio

La página de inicio (`/`) presenta la herramienta, al estilo del sitio de eXeLearning, con la
[identidad visual](#identidad-visual) de la marca y un diseño propio, sin la cabecera del editor. El editor se abre con
el botón **TalesLudos online**, que lleva a **Mis juegos** (`/jogos`).

La página incluye:

- una sección **hero** morada, con la composición ilustrativa de la marca y los botones **TalesLudos online** y
  **Juego de ejemplo**;
- **Sin registro**: explica que los juegos se guardan localmente, en el navegador, sin enviarse a un servidor, y
  recomienda guardar el archivo `.tlud` como copia de seguridad;
- **Cómo funciona** (escenario → lugares → escenas y desafíos → exportar), con los iconos de la marca;
- **Personajes**: Cacá, Bibi, João y Léo uno al lado del otro, con los sprites animados del motor y botones que
  cambian la pose de todos (espera, camina, celebra y se pone triste);
- el [vídeo tutorial](#vídeo-tutorial) que muestra cómo se construye el juego "La noche estrellada de Van Gogh";
- **Por qué usarlo**, **Acerca de** (el proyecto y sus valores: colaboración, acogida, difusión y accesibilidad),
  **El nombre** (el significado de *tales ludos*), **Cómo citar** (la referencia del manual, con botón para copiarla)
  y la **Historia** de las versiones;
- **Apoyo** (CAPES, UNIFAL-MG) y **Desarrollado con** (React, p5.js).

## Identidad visual

El diseño sigue el *manual de uso de la marca* Tales Ludos.

| Color | Hex | Uso |
|---|---|---|
| Morado (principal) | `#5A3ABA` | cabecera, hero, títulos, botones principales, marcas en el mapa |
| Naranja | `#E57145` | llamadas a la acción (**TalesLudos online**, **Ver**), marca seleccionada en el mapa |
| Gris | `#E3E3E3` | fondos de sección y botones secundarios, en lugar del blanco |

- **Tipografía:** Inter (Google Fonts) en todo el sitio. Jali Latin aparece solo en la firma (logotipo).
- **Firma (logotipo):** la versión preferente sobre fondos claros; la versión *fondo de color* (blanco y naranja) en la
  cabecera morada del editor; la versión en negativo (blanco) en el pie de página.
- **Elementos ilustrativos:** iconos en círculo (diálogo, controles, mapa, personaje, digital, tema) y composiciones de
  "circuito" en morado, naranja y gris.
- **Contraste:** en los botones naranjas el texto es morado oscuro (`#2C1D63`), ya que el blanco sobre naranja no
  alcanza el contraste mínimo para texto pequeño.

Los colores son variables CSS (`--tl-roxo`, `--tl-laranja`, `--tl-cinza`…) al principio de
[src/styles.css](src/styles.css), que también ajusta las variables de Bootstrap (`--bs-primary` etc.). Los archivos de
la marca están en [public/images/marca/](public/images/marca/):

```
logo.svg                       firma preferente (morado y naranja)
logo-fundo-colorido.svg        sobre fondo morado (blanco y naranja)
logo-negativo.svg              sobre fondo morado (todo blanco)
simbolo.svg                    versión reducida (solo el símbolo), base del favicon
simbolo-fundo-colorido.svg     versión reducida sobre fondo morado
icone-<elemento>-<color>.webp  iconos ilustrativos (morado y naranja)
composicao-<color>.webp        composiciones de fondo (morado, naranja y gris)
```

Los SVG se extrajeron de los PDF vectoriales del kit; los iconos y las composiciones se redujeron a partir de los PNG
del kit. Al crear piezas nuevas, sigue el manual: no apliques sombras, contornos ni colores fuera de la paleta a la
firma, no la deformes y respeta el área de protección a su alrededor.

## Cómo usar

- **Mis juegos**: los proyectos se guardan en el navegador (IndexedDB). El editor del mapa guarda automáticamente.
- **Editor del mapa**: muestra los lugares como el sendero del juego, con la misma línea punteada y las etiquetas
  "Inicio" y "Fin". Los nodos son morados cuando el lugar está listo, grises con borde rojo mientras falta el desafío y
  naranjas cuando están seleccionados.
- **Editor de texto** (presentación, escenas y desafíos): las imágenes pueden insertarse con el botón o arrastrarse al
  texto, y los vídeos se añaden con el botón de vídeo (un enlace de YouTube, por ejemplo). Toca o haz clic en una
  imagen o un vídeo para formatearlo, con el ratón o con el dedo en el móvil: arrastra el tirador redondo para cambiar
  el tamaño (los vídeos mantienen la proporción) y usa la barra de debajo para alinear a la izquierda, al centro o a la
  derecha, reducir o ampliar, usar el ancho completo o borrarlo. En el editor, los vídeos no se reproducen (al tocarlos
  se seleccionan); en el juego se reproducen con normalidad.
- **Retroalimentación para respuesta incorrecta** (opcional): en cada desafío, un campo de texto con una orientación
  para el jugador que se equivoque. Si se rellena, aparece en el juego después del error, antes de que el jugador
  vuelva a ver la escena.
- **Guardar proyecto en archivo**: descarga un archivo `.tlud` (un zip con `project.json` y la imagen de fondo). Úsalo
  como copia de seguridad o para continuar en otro ordenador, con **Abrir proyecto**.
- **Ver**: abre el juego en una nueva pestaña (`public/game/preview.html`, que lee el proyecto de IndexedDB).
- **Exportar juego (.zip)**: descarga el juego listo (`index.html`, el motor del juego, `config/game.js` e
  `imsmanifest.xml`). Descomprímelo y abre `index.html`, publícalo en cualquier servidor estático o súbelo a Moodle
  como SCORM.

> Los proyectos guardados en el navegador se borran si se borran los datos del sitio. Guarda el archivo `.tlud` con
> regularidad.

## Desarrollo

Requiere Node.js 18 o posterior (el despliegue usa Node.js 22).

```bash
npm install
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # genera dist/ (sitio estático)
npm run preview  # sirve dist/ localmente
```

`npm run build` genera un sitio estático. Como la aplicación usa rutas del navegador (`/jogos/...`), el servidor debe
devolver `index.html` para las rutas desconocidas.

### GitHub Pages

El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publica el sitio en cada push a `main` (o
manualmente en *Actions*). En el repositorio, en **Settings → Pages**, elige **Source: GitHub Actions**. La subruta
(`/<repositorio>/`) se define con `BASE_PATH` al compilar, y `404.html` (una copia de `index.html`) hace que las rutas
`/jogos/...` funcionen al recargar la página.

## Estructura

```
public/game/          motor del juego (sendero) copiado en cada juego exportado; preview.html para la vista previa
public/images/        imágenes de la interfaz
public/images/marca/  logotipos, iconos y composiciones de la identidad visual
public/video/         los vídeos tutoriales de la página de inicio y sus portadas
scripts/video-tutorial/  script que graba los vídeos tutoriales (ver "Volver a grabar el vídeo")
src/storage/          datos, sin dependencia de React:
  db.js               IndexedDB (espacio de trabajo)
  project.js          modelo del proyecto, áreas de conocimiento
  gameModel.js        reglas del recorrido (marcas, escenas, desafíos, validación)
  files.js            archivo .tlud, paquete .zip del juego, imsmanifest.xml
  actions.js          guardar archivo, exportar, vista previa
src/components/       cabecera del editor, lienzo del mapa (p5), editor de texto (Quill), editor de escena y desafío
  quillMediaResize.js módulo de Quill que redimensiona y alinea imágenes y vídeos (Pointer Events: ratón y táctil)
src/i18n/             idiomas: index.jsx (useI18n, translate) y un diccionario por idioma (pt, en, es, fr)
src/pages/            pantallas: página de inicio (Home.jsx), lista, formulario de datos, detalles, editor del mapa
src/styles.css        tema de la marca (variables --tl-*), estilos del editor y de la página de inicio (.landing-*)
```

### Idiomas en el código

La herramienta está en portugués, inglés, español y francés. La bandera de la esquina superior derecha (página de
inicio y editor) cambia el idioma; la elección se guarda en `localStorage` (`talesludos-idioma`) y, en la primera
visita, viene del idioma del navegador.

- Los textos están en [src/i18n/](src/i18n/), un archivo por idioma con las mismas claves (`pt.jsx` es la referencia).
  En los componentes usa `const { t } = useI18n()`; fuera de ellos, `translate()`.
- El motor del juego tiene su propio diccionario (`TEXTOS` en `public/game/js/jogo.js`). El juego exportado usa el
  idioma de la herramienta en el momento de la exportación (`idioma` en `config/game.js`); la vista previa y el juego
  de ejemplo usan el idioma seleccionado en la herramienta.
- El contenido escrito por el autor (título, escenas, desafíos) no se traduce.

### Motor del juego (sendero)

El juego exportado (y la vista previa del editor) usa el motor de [public/game/](public/game/), en HTML, CSS y
JavaScript puros, sin dependencias, y con la identidad visual de la marca:

- **Sendero sobre el mapa**: los lugares quedan donde el autor los marcó en la imagen y se convierten en paradas del
  sendero: completadas (✓), actual (naranja, pulsando, con el globo "Empezar") y bloqueadas (candado). El camino ya
  recorrido se vuelve naranja.
- **Elección de personaje**: en la pantalla de presentación, antes de empezar, el jugador elige quién recorrerá el
  sendero: **Cacá**, **Bibi**, **João** o **Léo** (el botón **Empezar el sendero** solo se activa después de elegir;
  las flechas del teclado también funcionan). La elección se aplica al mapa y a las reacciones, y se guarda con el
  progreso en SCORM. Los sprites están en `media/personagens/<id>/` (`idle`, `walk`, `alegre` y `triste`, 8 fotogramas
  de 240 × 181 px).
- **Personaje que camina**: después de cada acierto, el personaje camina hasta la siguiente parada a velocidad
  constante (los tramos más largos llevan más tiempo, de 0,9 s a 3,2 s), con aceleración suave al salir y frenada suave
  al llegar. El fotograma del sprite sigue la distancia recorrida, para que los pies no "patinen", y el personaje gira
  sin saltos. Al llegar, la escena de la nueva parada se abre sola.
- **Lección por parada**: la escena y después el desafío, a pantalla completa, con barra de progreso, botón
  **Comprobar** y una franja de resultado (morada si se acierta, naranja si se falla). Las paradas sin escena van
  directamente al desafío.
- **Reacción al resultado**: después de **Comprobar**, el personaje aparece en lugar de la lección, reaccionando a la
  respuesta:
  - **acierto**: salta de alegría, con los brazos en alto, rodeado de estrellas de colores, y una frase como "¡Muy
    bien!" o "¡Genial!"; tras unos 2,4 s, el personaje camina hasta la siguiente parada;
  - **error**: se pone triste, se sienta y llora (la secuencia se reproduce una vez y después solo se repite el
    llanto), con "Esta vez no…"; tras unos 2,8 s, se muestra otra vez la escena de la parada (o el desafío, si no hay
    escena). Si el autor escribió una **retroalimentación para respuesta incorrecta** en el desafío, aparece primero,
    en una pantalla propia, y el juego espera a que el jugador elija **Volver a ver la escena** o **Intentar de
    nuevo**.

  Una pequeña barra en el botón principal muestra el tiempo que falta para que el juego avance solo; al hacer clic se
  salta la espera. Las reacciones usan los sprites `alegre.png` y `triste.png` del personaje elegido.
- **Vidas**: 3 corazones. Cada error cuesta una vida; mientras el personaje está triste, el jugador puede ir
  directamente al desafío con **Intentar de nuevo**. Sin vidas, el juego espera un clic en **Volver a ver la escena**,
  y el jugador relee la escena y recibe vidas nuevas. En los desafíos de rellenar huecos y de asociación, los aciertos
  quedan fijados.
- **Nota**: `100 × (1 − errores / paradas)`, como mínimo 0, como en las versiones anteriores.
- **SCORM 1.2** ([js/scorm.js](public/game/js/scorm.js)): dentro de Moodle, el juego envía `cmi.core.score.raw` (0 a
  100) y `lesson_status = completed` al terminar, y guarda el progreso en `cmi.suspend_data` para que el alumno pueda
  seguir donde lo dejó. Fuera de un LMS, no se envía nada.
  **En Moodle, deja la Calificación máxima de la actividad SCORM en 100.** Con los métodos de calificación habituales,
  Moodle usa la nota recibida (0 a 100) sin convertirla: con Calificación máxima 10, un 75 % de aciertos aparecería como
  750 %. Para notas de 0 a 10, mantén la actividad en 100 y haz la conversión en el libro de calificaciones. La
  herramienta lo recuerda al exportar.
- **Adaptable y accesible**: funciona en el móvil, con el teclado (Enter comprueba, Esc vuelve al sendero) y con
  lectores de pantalla; respeta "reducir movimiento" (el personaje llega a la siguiente parada sin caminar y las
  reacciones quedan quietas).

```
public/game/js/jogo.js       motor (sendero, lecciones, vidas, fin del juego)
public/game/js/scorm.js      comunicación con el LMS (SCORM 1.2)
public/game/css/jogo.css     estilos con los colores de la marca
public/game/font/            Inter (woff2) y su licencia OFL, para funcionar sin conexión
public/game/media/           símbolo de la marca y, en personagens/<id>/ (caca, bibi, joao, leo), los sprites de
                             cada personaje: idle.png (de pie), walk.png (caminando), alegre.png y triste.png
                             (reacciones), todos con 8 fotogramas de 240 × 181 px y el personaje centrado
public/game/index.html       juego de ejemplo ("La noche estrellada de Van Gogh", en el idioma del sitio)
public/game/preview.html     vista previa del editor (lee el proyecto de IndexedDB)
```

### Formato del juego

El motor espera, en `config/game.js`, un objeto `game` con `title`, `introduce`, `marks.coords` (fracciones 0..1 del
área del mapa, con proporción 700×500), `links` secuenciales (marca k → k+1) y `scenes`/`challenges` vinculados a la
marca por `id`. Tipos de desafío: 1 verdadero o falso, 2 opción múltiple, 3 rellenar huecos (palabras entre `$`),
4 asociación, 5 respuesta corta. El campo opcional `feedback` (texto) se muestra al jugador después de un error.
El campo opcional `idioma` (`pt`, `en`, `es` o `fr`) define el idioma de los textos del motor.
El campo opcional `author` contiene el autor o los autores del juego, que aparecen en el aviso de licencia.

Los archivos `.tlud` son compatibles con los de la versión Vue con almacenamiento local, y el formato de
`config/game.js` es el mismo que en las versiones anteriores: los juegos antiguos funcionan en el nuevo motor (los
desafíos sin `type` se tratan como verdadero o falso).

## Licencia

[![CC BY-NC-SA 4.0](public/images/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Tales Ludos se distribuye bajo la licencia **Creative Commons Atribución-NoComercial-CompartirIgual 4.0
Internacional** ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)): se permite copiar, adaptar y redistribuir, reconociendo la autoría, sin
fines comerciales y manteniendo la misma licencia en las adaptaciones. El texto completo está en [LICENSE](LICENSE).

Los **juegos creados con Tales Ludos** también se publican bajo la CC BY-NC-SA 4.0:

- en los datos del juego, el campo opcional **Autor(es)** reconoce a quien creó el juego;
- las pantallas de presentación y final del juego muestran el aviso de licencia, con el sello CC, el título, el autor
  y el enlace a la licencia en el idioma del juego;
- el paquete exportado incluye un `LICENSE.txt` (el aviso y el texto legal completo), `<link rel="license">` y
  `<meta name="author">` en `index.html` y la licencia en los metadatos de `imsmanifest.xml` (SCORM).

Excepciones: la fuente Inter (`public/game/font/`) se distribuye bajo la SIL Open Font License 1.1, y las
dependencias de npm mantienen sus propias licencias.

## Cómo citar

SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães. **Manual do Tales Ludos**: uma ferramenta online
para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025. DOI:
https://doi.org/10.31560/pimentacultural/978-85-7221-391-2

(El manual es un libro en portugués.)

## Estudiantes colaboradores

Estudiantes de la UNIFAL-MG que trabajaron en el desarrollo de Tales Ludos:

- **Daniel da Costa Lima** y **Renan Magalhães Lage**: coautores del [manual de Tales Ludos](https://doi.org/10.31560/pimentacultural/978-85-7221-391-2) y responsables
  del curso sobre la herramienta en Moodle.
- **Eduardo Guerreiro Rocha**: trabajo de fin de grado (TCC) en Ciencias de la Computación, *Reengenharia de um sistema web educacional: migração para arquitetura REST com padrão repository e node.js*
  ([Repositorio Institucional de la UNIFAL-MG](https://repositorio.unifal-mg.edu.br/items/8a401bc1-626f-4746-b139-66a285c7c99e)).
- **Isabelle Sgrignero** y **Jasmine G. França**: trabajo de fin de grado (TCC, 2024) en Ciencias de la
  Computación, *Aprimorando a experiência de aplicação de um sistema de elaboração de jogos educacionais online: inovação em ferramentas e recursos interativos* ([PDF](https://www.unifal-mg.edu.br/dcc/wp-content/uploads/sites/221/2024/10/TCC_IsabelleJasmine.pdf)).

## Idea original y contacto

Proyecto ideado por el **Prof. Luiz Eduardo da Silva** (UNIFAL-MG).

Contacto: [talesludos@gmail.com](mailto:talesludos@gmail.com)
