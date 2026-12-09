<p align="center">
  <img src="public/images/marca/logo.svg" alt="Tales Ludos" width="220">
</p>

<p align="center"><b>Português</b> · <a href="README.en.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a></p>

# Tales Ludos (React)

Ferramenta de autoria de jogos educacionais baseados em um mapa: o autor escolhe uma imagem de fundo, marca locais
nela e define, para cada local, uma cena (conteúdo) e um desafio. No jogo gerado, os locais viram uma **trilha**
sobre a imagem: o jogador conclui um local por vez, com vidas, e a nota final pode ir para o Moodle (pacote SCORM 1.2).

Esta versão roda **inteiramente no navegador**, sem backend, banco de dados ou cadastro, no mesmo modelo do
eXeLearning online.

**Acesse:** https://talesludos.bcc.unifal-mg.edu.br/

## Languages

*Tales Ludos* is an authoring tool for map-based educational games: authors choose a background image, mark places
on it and, at each place, add a scene (content) and a challenge. In the generated game, the places become a trail
that players follow one stop at a time, with lives; the final score can be sent to Moodle (SCORM 1.2 package). It runs
entirely in the browser, with no sign-up.

The tool is available in **Portuguese, English, Spanish and French**. Use the flag in the top-right corner (on the
home page and in the editor) to switch languages. Your choice is remembered in the browser; on your first visit, the
tool follows your browser's language.

- The game engine (buttons, messages, character selection, final score) is translated too. An exported game uses
  the language the tool was set to when it was exported.
- Content written by the author (title, scenes, challenges) is not translated.

Tutorial videos (no audio, with on-screen captions), each showing the tool and the game in that language:

| Language   | Video                                                                                            | Length  |
| ---------- | ------------------------------------------------------------------------------------------------ | ------- |
| Portuguese | [como-criar-um-jogo.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo.mp4)    | 4min17s |
| English    | [como-criar-um-jogo-en.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4) | 4min19s |
| Spanish    | [como-criar-um-jogo-es.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4) | 4min21s |
| French     | [como-criar-um-jogo-fr.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4) | 4min22s |

The rest of this README is in Portuguese. **A full English version is in [README.en.md](README.en.md)** (también en [español](README.es.md), aussi en [français](README.fr.md)).

## O nome

Em latim, *tales ludos* quer dizer "tais jogos" ou "jogos assim", ou seja, jogos desse tipo. *Tales* é o plural de
*talis*, "tal" ou "de tal natureza". *Ludos* é o plural de *ludus* no caso acusativo, a forma usada para o objeto de um
verbo. Uma frase como *tales ludos amo* significa "amo jogos assim".

Significados que reforçam o nome:

- ***Ludus*** também quer dizer escola e treino. O *ludus litterarius* era a escola das primeiras letras. O *ludus
  gladiatorius* era onde os gladiadores treinavam.
- ***Tales*** lembra *tali*, os ossinhos de astrágalo que os romanos usavam como dados. A expressão para jogar com eles
  era *talis ludere*. A semelhança não vem da gramática, mas liga o nome à tradição do jogo.
- Em inglês, ***tales*** são histórias. Para quem lê em inglês, o nome sugere "histórias jogáveis", o que combina com o
  papel da narrativa no círculo mágico de Huizinga.

## Vídeo tutorial

[![Vídeo: como criar um jogo no Tales Ludos](public/video/como-criar-um-jogo.jpg)](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo.mp4)

*Clique na imagem para assistir (4min17s).* O vídeo mostra, do início ao fim, a construção do jogo
"Noite estrelada de Van Gogh":

1. **Dados do jogo**: título, autor (que aparece no aviso de licença), apresentação com imagem inserida no texto e formatada (tamanho ajustado pela alça e
   alinhamento ao centro), a pintura como imagem de fundo e a área de conhecimento;
2. **Mapa**: os quatro locais marcados sobre a pintura;
3. **Cenas e desafios** de múltipla escolha em cada local (do 2º ao 4º local, em velocidade acelerada), com o
   **feedback para resposta errada** no 1º e no 3º local;
4. **Jogando a trilha**: apresentação e escolha do personagem, cena, desafio e **Verificar**; o personagem festeja o acerto e caminha até o
   próximo local, cuja cena abre sozinha; um erro proposital deixa o personagem triste, custa uma vida, mostra o
   feedback do autor e depois a cena de novo; no fim, a nota;
5. **Salvar projeto em arquivo** (`.tlud`) e **Exportar jogo (.zip)** para publicar ou enviar ao Moodle.

O vídeo não tem áudio: as explicações aparecem em legendas na tela. Ele também está na página inicial do site.

Há também versões em outras línguas, com a ferramenta, o jogo e as legendas traduzidos. A página inicial mostra a
versão da língua escolhida:

- inglês: [como-criar-um-jogo-en.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-en.mp4) (4min19s);
- espanhol: [como-criar-um-jogo-es.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-es.mp4) (4min21s);
- francês: [como-criar-um-jogo-fr.mp4](https://talesludos.bcc.unifal-mg.edu.br/video/como-criar-um-jogo-fr.mp4) (4min22s).

### Regravar o vídeo

O vídeo é gerado automaticamente por [scripts/video-tutorial/](scripts/video-tutorial/), que reproduz a construção do
jogo num Chrome headless. Depois de mudar a interface, regrave para o vídeo continuar fiel ao site:

```bash
npm install
scripts/video-tutorial/gravar.sh
```

Requer **ffmpeg** e **Google Chrome** (em outro caminho, use `CHROME=/caminho/do/chrome`). O script faz o build, serve
o site com `vite preview`, grava a construção do jogo (cerca de 5 minutos) e sobrescreve
`public/video/como-criar-um-jogo.mp4` e a capa `.jpg`; com `OUT_DIR=/outra/pasta`, grava em outro lugar. No fim, ele
mostra a duração do vídeo: atualize-a acima.

Para as outras línguas, use `VIDEO_LANG=en`, `es` ou `fr`, por exemplo `VIDEO_LANG=es scripts/video-tutorial/gravar.sh`:
grava `como-criar-um-jogo-es.mp4` e a capa `-es.jpg`, com a ferramenta e o jogo em espanhol. O conteúdo do jogo, as legendas e os textos da interface usados
para achar botões e campos de cada língua ficam em `TEXTS`, no `gravar.mjs`; ao mudar um texto da interface em
`src/i18n` ou no motor do jogo, atualize-o também ali.

- [gravar.mjs](scripts/video-tutorial/gravar.mjs): o roteiro (textos do jogo, legendas, cliques e esperas), com
  `puppeteer-core`. Grava em três partes; a do meio (cenas e desafios dos locais 2 a 4) é acelerada em 3x. Usa um
  gravador próprio (e não `page.screencast()`, que descarta quadros quando a página anima a 60 quadros/s e deixava
  as animações aceleradas no vídeo).
- [gravar.sh](scripts/video-tutorial/gravar.sh): build, servidor, gravação, junção das partes e o MP4 final.
- [imagens/](scripts/video-tutorial/imagens/): a pintura (fundo do mapa) e a imagem da apresentação.

## Página inicial

A página inicial (`/`) apresenta a ferramenta, no estilo do site do eXeLearning, com a
[identidade visual](#identidade-visual) da marca e layout próprio, sem o cabeçalho do editor. O editor é aberto pelo botão **TalesLudos online**, que leva a **Meus jogos** (`/jogos`).

A página traz:

- **Destaque** em roxo, com a composição ilustrativa da marca e os botões **TalesLudos online** e **Exemplo de jogo**;
- **Não é preciso criar conta**: explica que os jogos são salvos localmente, no navegador, sem envio a servidor, e
  recomenda salvar o `.tlud` como cópia de segurança;
- **Como funciona** (cenário → locais → cenas e desafios → exportação), com os ícones da marca;
- **Personagens**: Cacá, Bibi, João e Léo lado a lado, com os sprites do motor animados e botões para trocar a
  pose de todos (espera, caminhada, comemoração e tristeza);
- o [vídeo tutorial](#vídeo-tutorial) com a construção do jogo "Noite estrelada de Van Gogh";
- **Por que usar**, **Sobre** (o projeto e seus valores: colaboração, acolhimento, disseminação e acessibilidade),
  **O nome** (o significado de *tales ludos*), **Como citar** (a referência do manual, com botão para copiar) e o **Histórico** das versões;
- **Apoio** (CAPES, UNIFAL-MG) e **Desenvolvido com** (React, p5.js).

## Identidade visual

O layout segue o *Manual de uso da marca* Tales Ludos.

| Cor | Hex | Uso |
|---|---|---|
| Roxo (principal) | `#5A3ABA` | cabeçalho, destaque, títulos, botões principais, marcas no mapa |
| Laranja | `#E57145` | chamadas para ação (**TalesLudos online**, **Visualizar**), marca selecionada no mapa |
| Cinza | `#E3E3E3` | fundos de seção e botões secundários, no lugar do branco |

- **Tipografia:** Inter (Google Fonts) em todo o site. A Jali Latin aparece apenas na assinatura (logo).
- **Assinatura (logo):** versão preferencial sobre fundo claro; versão *fundo colorido* (branco e laranja) no
  cabeçalho roxo do editor; versão em negativo (branca) no rodapé.
- **Elementos ilustrativos:** ícones em círculo (diálogo, controles, mapa, personagem, digital, temática) e
  composições de "circuito" em roxo, laranja e cinza.
- **Contraste:** nos botões laranja o texto é roxo-escuro (`#2C1D63`), pois branco sobre laranja não atinge o
  contraste mínimo para textos pequenos.

As cores ficam em variáveis CSS (`--tl-roxo`, `--tl-laranja`, `--tl-cinza`…) no início de
[src/styles.css](src/styles.css), que também ajusta as variáveis do Bootstrap (`--bs-primary` etc.). Os arquivos da
marca ficam em [public/images/marca/](public/images/marca/):

```
logo.svg                       assinatura preferencial (roxo e laranja)
logo-fundo-colorido.svg        sobre fundo roxo (branco e laranja)
logo-negativo.svg              sobre fundo roxo (toda branca)
simbolo.svg                    versão reduzida (só o símbolo), base do favicon
simbolo-fundo-colorido.svg     versão reduzida sobre fundo roxo
icone-<elemento>-<cor>.webp    ícones ilustrativos (roxo e laranja)
composicao-<cor>.webp          composições de fundo (roxo, laranja e cinza)
```

Os SVGs foram extraídos dos PDFs vetoriais do kit; ícones e composições foram reduzidos a partir dos PNGs do kit.
Ao criar novas peças, siga o manual: não aplique sombras, contornos ou cores fora da paleta na assinatura, não a
distorça e respeite a área de preservação ao redor dela.

## Como usar

- **Meus jogos**: os projetos ficam guardados no navegador (IndexedDB). O editor do mapa grava automaticamente.
- **Editor do mapa**: mostra os locais como a trilha do jogo, com o mesmo pontilhado e os rótulos "Início" e "Fim".
  Os nós ficam roxos quando o local está pronto, cinza com borda vermelha quando ainda falta o desafio e laranja
  quando estão selecionados.
- **Editor de texto** (apresentação, cenas e desafios): imagens podem ser inseridas pelo botão ou arrastadas para o
  texto, e vídeos entram pelo botão de vídeo (link do YouTube, por exemplo). Toque ou clique numa imagem ou vídeo
  para formatá-lo, com mouse ou com o dedo no celular: arraste a alça redonda para mudar o tamanho (o vídeo mantém a
  proporção) e use a barra que aparece embaixo para alinhar à esquerda, ao centro ou à direita, diminuir, aumentar,
  ocupar a largura toda ou apagar. No editor, o vídeo não toca (o toque serve para selecioná-lo); no jogo ele toca
  normalmente.
- **Feedback para resposta errada** (opcional): em cada desafio, um campo de texto com uma orientação para o
  jogador que errar. Se preenchido, aparece no jogo depois do erro, antes de o jogador rever a cena.
- **Salvar projeto em arquivo**: baixa um `.tlud` (zip com `project.json` e a imagem de fundo). Use como cópia de
  segurança ou para continuar em outro computador, com **Abrir projeto**.
- **Visualizar**: abre o jogo em uma nova aba (`public/game/preview.html`, que lê o projeto do IndexedDB).
- **Exportar jogo (.zip)**: baixa o jogo pronto (`index.html`, motor do jogo, `config/game.js` e `imsmanifest.xml`).
  Descompacte e abra o `index.html`, publique em qualquer servidor estático ou envie ao Moodle como SCORM.

> Os projetos guardados no navegador são apagados se os dados do site forem limpos. Salve o `.tlud` regularmente.

## Desenvolvimento

Requer Node.js 18 ou superior (o deploy usa Node.js 22).

```bash
npm install
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
npm run build    # gera dist/ (site estático)
npm run preview  # serve o dist/ localmente
```

O resultado de `npm run build` é um site estático. Como o app usa rotas do navegador (`/jogos/...`), o servidor deve
devolver `index.html` para caminhos desconhecidos.

### GitHub Pages

O workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publica o site a cada push na `main`
(ou manualmente em *Actions*). No repositório, em **Settings → Pages**, escolha **Source: GitHub Actions**.
O subcaminho (`/<repositório>/`) é definido por `BASE_PATH` no build, e o `404.html` (cópia do `index.html`)
faz as rotas `/jogos/...` funcionarem ao recarregar a página.

## Estrutura

```
public/game/          motor do jogo (trilha) copiado para cada jogo exportado; preview.html para visualizar
public/images/        imagens da interface
public/images/marca/  logos, ícones e composições da identidade visual
public/video/         vídeo tutorial da página inicial e sua capa
scripts/video-tutorial/  script que grava o vídeo tutorial (ver "Regravar o vídeo")
src/storage/          dados, sem dependência de React:
  db.js               IndexedDB (área de trabalho)
  project.js          modelo do projeto, áreas de conhecimento
  gameModel.js        regras do roteiro (marcas, cenas, desafios, validação)
  files.js            arquivo .tlud, pacote .zip do jogo, imsmanifest.xml
  actions.js          salvar arquivo, exportar, visualizar
src/components/       cabeçalho do editor, canvas do mapa (p5), editor de texto (Quill), editor de cena e desafio
  quillMediaResize.js módulo do Quill que redimensiona e alinha imagens e vídeos (Pointer Events: mouse e toque)
src/i18n/             idiomas: index.jsx (useI18n, translate) e um dicionário por língua (pt, en, es, fr)
src/pages/            telas: página inicial (Home.jsx), lista, dados do jogo, detalhes, editor do mapa
src/styles.css        tema da marca (variáveis --tl-*), estilos do editor e da página inicial (classes .landing-*)
```

### Idiomas

A ferramenta está em português, inglês, espanhol e francês. A bandeira no canto superior direito (página inicial e
editor) troca a língua; a escolha fica no `localStorage` (`talesludos-idioma`) e, na primeira visita, vem da língua
do navegador.

- Os textos ficam em [src/i18n/](src/i18n/), um arquivo por língua com as mesmas chaves (`pt.jsx` é a referência).
  Nos componentes use `const { t } = useI18n()`; fora deles, `translate()`.
- O motor do jogo tem o próprio dicionário (`TEXTOS` em `public/game/js/jogo.js`). O jogo exportado usa a língua
  da ferramenta no momento da exportação (`idioma` em `config/game.js`); a visualização e o jogo de exemplo usam a
  língua escolhida na ferramenta.
- O conteúdo escrito pelo autor (título, cenas, desafios) não é traduzido.

### Motor do jogo (trilha)

O jogo exportado (e a visualização do editor) usa o motor em [public/game/](public/game/), em HTML, CSS e JavaScript
puros, sem dependências, com a identidade visual da marca:

- **Trilha sobre o mapa**: os locais ficam onde o autor os marcou na imagem e viram nós da trilha: concluído (✓),
  atual (laranja, pulsando, com o balão "Começar") e bloqueado (cadeado). O caminho já percorrido fica laranja.
- **Escolha do personagem**: na apresentação, antes de começar, o jogador escolhe quem vai percorrer a trilha:
  **Cacá**, **Bibi**, **João** ou **Léo** (o botão de começar só fica ativo depois da escolha; dá para usar as
  setas do teclado). A escolha vale para o mapa e para as reações, e é guardada junto com o progresso no SCORM.
  Os sprites ficam em `media/personagens/<id>/` (`idle`, `walk`, `alegre` e `triste`, 8 quadros de 240 × 181 px).
- **Personagem caminhando**: a cada acerto, o personagem anda até o próximo local em velocidade constante (trechos
  longos levam mais tempo, de 0,9 s a 3,2 s), com aceleração na saída e freada na chegada. O quadro do sprite
  acompanha a distância percorrida, para os pés não "deslizarem", e ele vira de lado sem saltos. Ao chegar, a cena
  do novo local abre sozinha.
- **Lição por local**: a cena e depois o desafio, em tela cheia, com barra de progresso, botão **Verificar** e uma
  faixa de resultado (roxa no acerto, laranja no erro). Locais sem cena vão direto ao desafio.
- **Reação ao resultado**: depois de **Verificar**, o personagem aparece no lugar da lição reagindo à resposta:
  - **acerto**: pula de alegria, de braços para cima, com estrelas coloridas em volta, e uma frase como
    "Muito bem!" ou "Mandou bem!"; após cerca de 2,4 s, ele caminha até o próximo local;
  - **erro**: fica triste, senta e chora (a sequência toca uma vez e depois repete só o choro), com "Não foi dessa
    vez…"; após cerca de 2,8 s, a cena do local é mostrada de novo (ou o desafio, se não houver cena). Se o
    autor escreveu um **feedback para resposta errada** no desafio, ele aparece antes, numa tela própria, e o
    jogo espera o jogador escolher **Rever a cena** ou **Tentar de novo**.

  Uma barrinha no botão principal mostra o tempo até o jogo seguir sozinho; clicar nele pula a espera. As reações
  usam os sprites `alegre.png` e `triste.png` do personagem escolhido.
- **Vidas**: 3 corações. Cada erro custa uma vida; enquanto o personagem está triste, o jogador pode ir direto ao
  desafio com **Tentar de novo**. Sem vidas, o jogo espera o clique em **Rever a cena**, e o jogador relê a cena e
  recebe vidas novas. Em lacunas e associações, as respostas certas ficam travadas.
- **Nota**: `100 × (1 − erros / locais)`, no mínimo 0, como nas versões anteriores.
- **SCORM 1.2** ([js/scorm.js](public/game/js/scorm.js)): dentro do Moodle, o jogo envia `cmi.core.score.raw` (0 a
  100) e `lesson_status = completed` ao terminar, e guarda o progresso em `cmi.suspend_data` para o aluno continuar
  de onde parou. Fora de um LMS, nada é enviado.
  **No Moodle, deixe a Nota máxima da atividade SCORM em 100.** Com os métodos de avaliação usuais, o Moodle usa a
  nota recebida (0 a 100) sem convertê-la: com Nota máxima 10, 75% de acerto apareceria como 750%. Para notas de 0 a
  10, mantenha a atividade em 100 e faça a conversão no livro de notas. A ferramenta lembra disso ao exportar.
- **Responsivo e acessível**: funciona no celular, com teclado (Enter verifica, Esc volta à trilha) e leitores de
  tela; respeita "reduzir movimento" (o personagem chega ao próximo local sem caminhar e as reações ficam paradas).

```
public/game/js/jogo.js       motor (trilha, lições, vidas, fim de jogo)
public/game/js/scorm.js      comunicação com o LMS (SCORM 1.2)
public/game/css/jogo.css     estilos com as cores da marca
public/game/font/            Inter (woff2) e sua licença OFL, para funcionar offline
public/game/media/           símbolo da marca e, em personagens/<id>/ (caca, bibi, joao, leo), os sprites de
                             cada personagem: idle.png (parado), walk.png (andando), alegre.png e triste.png
                             (reações), todos com 8 quadros de 240 × 181 px e o boneco centrado
public/game/index.html       jogo de exemplo ("Noite estrelada de Van Gogh", no idioma do site)
public/game/preview.html     visualização do editor (lê o projeto do IndexedDB)
```

### Formato do jogo

O motor espera, em `config/game.js`, um objeto `game` com `title`, `introduce`,
`marks.coords` (frações 0..1 da área do mapa, que tem proporção 700×500), `links` sequenciais (marca k → k+1) e
`scenes`/`challenges` ligados à marca pelo `id`. Tipos de desafio: 1 verdadeiro ou falso, 2 múltipla escolha,
3 preenchimento de lacuna (palavras entre `$`), 4 associação, 5 resposta curta. O campo `feedback` (texto, opcional)
é mostrado ao jogador quando ele erra o desafio. O campo `idioma` (opcional: `pt`, `en`, `es` ou `fr`) define a
língua dos textos do motor. O campo `author` (opcional) traz o(s) autor(es), mostrado(s) no aviso de licença.

Os arquivos `.tlud` são compatíveis com os da versão Vue com armazenamento local, e o formato de `config/game.js` é o
mesmo das versões anteriores: jogos antigos rodam no motor novo (desafios sem `type` são tratados como verdadeiro ou
falso).

## Licença

[![CC BY-NC-SA 4.0](public/images/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

O Tales Ludos é distribuído sob a licença **Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0
Internacional** ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)): é permitido copiar, adaptar e redistribuir, dando o crédito, sem fins
comerciais e mantendo a mesma licença nas adaptações. O texto completo está em [LICENSE](LICENSE).

Os **jogos criados com o Tales Ludos** também saem sob a CC BY-NC-SA 4.0:

- nos dados do jogo, o campo opcional **Autor(es)** dá o crédito a quem criou o jogo;
- as telas de apresentação e final do jogo mostram o aviso de licença, com o selo CC, o título, o autor e o link para
  a licença na língua do jogo;
- o pacote exportado traz um `LICENSE.txt` (o aviso e o texto legal completo), `<link rel="license">` e
  `<meta name="author">` no `index.html` e a licença nos metadados do `imsmanifest.xml` (SCORM).

Exceções: a fonte Inter (`public/game/font/`) é distribuída sob a SIL Open Font License 1.1, e as dependências do npm
seguem as próprias licenças.

## Como citar

SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães. **Manual do Tales Ludos**: uma ferramenta online
para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025. DOI:
https://doi.org/10.31560/pimentacultural/978-85-7221-391-2

## Alunos colaboradores

Estudantes da UNIFAL-MG que trabalharam no desenvolvimento do Tales Ludos:

- **Daniel da Costa Lima** e **Renan Magalhães Lage**: escrita do [Manual do Tales Ludos](https://doi.org/10.31560/pimentacultural/978-85-7221-391-2) e realização do
  curso sobre a ferramenta no Moodle.
- **Eduardo Guerreiro Rocha**: TCC em Ciência da Computação, *Reengenharia de um sistema web educacional: migração para arquitetura REST com padrão repository e node.js*
  ([Repositório Institucional da UNIFAL-MG](https://repositorio.unifal-mg.edu.br/items/8a401bc1-626f-4746-b139-66a285c7c99e)).
- **Isabelle Sgrignero** e **Jasmine G. França**: TCC em Ciência da Computação (2024), *Aprimorando a experiência de aplicação de um sistema de elaboração de jogos educacionais online: inovação em ferramentas e recursos interativos*
  ([PDF](https://www.unifal-mg.edu.br/dcc/wp-content/uploads/sites/221/2024/10/TCC_IsabelleJasmine.pdf); ver [Produções acadêmicas 2024 do DCC](https://www.unifal-mg.edu.br/dcc/producoes-academicas-2024/)).

## Idealização e contato

Projeto idealizado pelo **Prof. Luiz Eduardo da Silva** (UNIFAL-MG).

Contato: [talesludos@gmail.com](mailto:talesludos@gmail.com)
