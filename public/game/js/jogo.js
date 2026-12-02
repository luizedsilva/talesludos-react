// Tales Ludos: motor do jogo.
// Os locais marcados pelo autor na imagem viram uma trilha: cada local tem uma cena (conteúdo)
// e um desafio; ao acertar, o próximo local é liberado. O jogador tem vidas: cada erro custa uma.
//
// Entrada: variável global "game" (config/game.js), no mesmo formato das versões anteriores:
//   { title, introduce, marks: { coords: [{ id, x, y }] }, links, scenes: [{ id, content }],
//     challenges: [{ id, type, content, correct, options, correctOptionIndex, answer, associations, feedback }] }
// ("feedback" é opcional: texto mostrado ao jogador quando ele erra, antes de rever a cena)
// e a imagem do mapa em <img id="mapa">.
// Antes de começar, o jogador escolhe o personagem que vai percorrer a trilha.
(function () {
  'use strict';

  var VIDAS = 3;

  // Personagens disponíveis. Os sprites ficam em media/personagens/<id>/ e o CSS os escolhe
  // pela classe tl-p-<id> (ver "Personagens" em css/jogo.css).
  var PERSONAGENS = [
    { id: 'caca', nome: 'Cacá' },
    { id: 'bibi', nome: 'Bibi' },
    { id: 'joao', nome: 'João' },
    { id: 'leo', nome: 'Léo' }
  ];

  // ---------------------------------------------------------------------------------------
  // Idiomas
  // ---------------------------------------------------------------------------------------
  // O idioma vem de window.game.idioma (jogo exportado); senão, da escolha gravada pelo app
  // em localStorage ('talesludos-idioma'); senão, português.
  // Chaves terminadas em _1 / _n são formas de singular / plural (ver tn()).
  // {nome} é substituído pelo parâmetro de mesmo nome. No francês, o espaço antes de ! ? : ; %
  // vira espaço inseparável automaticamente (ver t()).
  var IDIOMAS = ['pt', 'en', 'es', 'fr'];
  var LANG_HTML = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr' };

  var TEXTOS = {
    pt: {
      jogo: 'Jogo',
      progressoAria: 'Progresso na trilha',
      progresso: '{feitos} de {total}',
      vidas_1: '{n} vida',
      vidas_n: '{n} vidas',
      local: 'Local {n}',
      localConcluidoAria: 'Local {n}, concluído. Rever a cena',
      localComecarAria: 'Local {n}: começar',
      localBloqueadoAria: 'Local {n}, bloqueado',
      comecar: 'Começar',
      dicaContinuar: 'Toque no local destacado para continuar a trilha.',
      dicaConcluida: 'Trilha concluída! Toque em um local para rever a cena.',
      voltarTrilha: 'Voltar à trilha',
      rotuloCena: 'Local {n} · Cena',
      rotuloDesafio: 'Local {n} · Desafio',
      rotuloFeedback: 'Local {n} · Feedback',
      semCena: 'Este local não tem cena.',
      continuar: 'Continuar',
      verificar: 'Verificar',
      verdadeiro: 'Verdadeiro',
      falso: 'Falso',
      lacuna: 'Lacuna {n}',
      associacaoAria: 'Associação de {texto}',
      selecione: 'Selecione…',
      digiteResposta: 'Digite a sua resposta',
      resposta: 'Resposta',
      frasesAcerto: ['Muito bem!', 'Mandou bem!', 'Isso aí!', 'Excelente!'],
      respostaCorreta: 'Resposta correta.',
      anuncioErro: 'Resposta incorreta. Você perdeu uma vida.',
      naoFoiDessaVez: 'Não foi dessa vez…',
      respostaIncorreta: 'Resposta incorreta',
      perdeuVida: 'Você perdeu uma vida.',
      resta_1: 'Resta 1.',
      resta_n: 'Restam {n}.',
      vidasAcabaramAnuncio: 'Suas vidas acabaram.',
      vidasAcabaram: 'Suas vidas acabaram',
      reverCena: 'Rever a cena',
      tentarNovo: 'Tentar de novo',
      ganhouVidas: 'Leia a cena com atenção e tente outra vez. Você ganhou {n} vidas novas.',
      localConcluido: 'Local {n} concluído.',
      regrasLocais_1: '{n} local na trilha',
      regrasLocais_n: '{n} locais na trilha',
      regrasVidas: '{n} vidas: cada erro custa uma',
      regrasAcerte: 'Acerte o desafio para liberar o próximo local',
      continuarParei: 'Continuar de onde parei',
      comecarTrilha: 'Começar a trilha',
      escolhaTitulo: 'Escolha o seu personagem',
      escolhaAviso: 'Escolha um personagem para começar.',
      escolhaVai: '{nome} vai percorrer a trilha com você.',
      fimParabens: 'Parabéns! Você concluiu a trilha.',
      fimConcluiu: 'Você concluiu a trilha!',
      fimAcertou: 'Você acertou {n}% das questões.',
      fimErros: 'Erros acontecem, é importante aprender com eles. Que tal jogar de novo?',
      porcentagem: '{n}%',
      locais_1: 'local',
      locais_n: 'locais',
      erros_1: 'erro',
      erros_n: 'erros',
      trilhaConcluida: 'Trilha concluída',
      verTrilha: 'Ver a trilha',
      jogarNovo: 'Jogar de novo',
      anuncioFim: 'Trilha concluída. Nota: {n}%.',
      naoCarregou: 'Não foi possível carregar o jogo.',
      semLocais: 'Este jogo ainda não tem locais marcados no mapa.',
      // aviso de licença (telas de apresentação e final); {licenca} vira o link para a licença
      licencaComAutor: '“{titulo}”, de {autor}, está licenciado sob a {licenca}.',
      licencaSemAutor: '“{titulo}” está licenciado sob a {licenca}.',
      licencaSelo: 'Licença CC BY-NC-SA 4.0'
    },
    en: {
      jogo: 'Game',
      progressoAria: 'Trail progress',
      progresso: '{feitos} of {total}',
      vidas_1: '{n} life',
      vidas_n: '{n} lives',
      local: 'Stop {n}',
      localConcluidoAria: 'Stop {n}, completed. Review the scene',
      localComecarAria: 'Stop {n}: start',
      localBloqueadoAria: 'Stop {n}, locked',
      comecar: 'Start',
      dicaContinuar: 'Tap the highlighted stop to continue along the trail.',
      dicaConcluida: 'Trail complete! Tap a stop to review its scene.',
      voltarTrilha: 'Back to the trail',
      rotuloCena: 'Stop {n} · Scene',
      rotuloDesafio: 'Stop {n} · Challenge',
      rotuloFeedback: 'Stop {n} · Feedback',
      semCena: 'This stop has no scene.',
      continuar: 'Continue',
      verificar: 'Check',
      verdadeiro: 'True',
      falso: 'False',
      lacuna: 'Blank {n}',
      associacaoAria: 'Match for {texto}',
      selecione: 'Select…',
      digiteResposta: 'Type your answer',
      resposta: 'Answer',
      frasesAcerto: ['Well done!', 'Great job!', 'That\'s it!', 'Excellent!'],
      respostaCorreta: 'Correct answer.',
      anuncioErro: 'Wrong answer. You lost a life.',
      naoFoiDessaVez: 'Not this time…',
      respostaIncorreta: 'Wrong answer',
      perdeuVida: 'You lost a life.',
      resta_1: '1 left.',
      resta_n: '{n} left.',
      vidasAcabaramAnuncio: 'You are out of lives.',
      vidasAcabaram: 'You are out of lives',
      reverCena: 'Review the scene',
      tentarNovo: 'Try again',
      ganhouVidas: 'Read the scene carefully and try again. You got {n} new lives.',
      localConcluido: 'Stop {n} complete.',
      regrasLocais_1: '{n} stop on the trail',
      regrasLocais_n: '{n} stops on the trail',
      regrasVidas: '{n} lives: each mistake costs one',
      regrasAcerte: 'Get the challenge right to unlock the next stop',
      continuarParei: 'Continue where I left off',
      comecarTrilha: 'Start the trail',
      escolhaTitulo: 'Choose your character',
      escolhaAviso: 'Choose a character to start.',
      escolhaVai: '{nome} will walk the trail with you.',
      fimParabens: 'Congratulations! You finished the trail.',
      fimConcluiu: 'You finished the trail!',
      fimAcertou: 'You got {n}% of the questions right.',
      fimErros: 'Mistakes happen, and it\'s important to learn from them. How about playing again?',
      porcentagem: '{n}%',
      locais_1: 'stop',
      locais_n: 'stops',
      erros_1: 'mistake',
      erros_n: 'mistakes',
      trilhaConcluida: 'Trail complete',
      verTrilha: 'See the trail',
      jogarNovo: 'Play again',
      anuncioFim: 'Trail complete. Score: {n}%.',
      naoCarregou: 'The game could not be loaded.',
      semLocais: 'This game has no stops marked on the map yet.',
      // aviso de licença (telas de apresentação e final); {licenca} vira o link para a licença
      licencaComAutor: '“{titulo}” by {autor} is licensed under {licenca}.',
      licencaSemAutor: '“{titulo}” is licensed under {licenca}.',
      licencaSelo: 'CC BY-NC-SA 4.0 licence'
    },
    es: {
      jogo: 'Juego',
      progressoAria: 'Progreso en el sendero',
      progresso: '{feitos} de {total}',
      vidas_1: '{n} vida',
      vidas_n: '{n} vidas',
      local: 'Parada {n}',
      localConcluidoAria: 'Parada {n}, completada. Volver a ver la escena',
      localComecarAria: 'Parada {n}: empezar',
      localBloqueadoAria: 'Parada {n}, bloqueada',
      comecar: 'Empezar',
      dicaContinuar: 'Toca la parada destacada para seguir por el sendero.',
      dicaConcluida: '¡Sendero completado! Toca una parada para volver a ver la escena.',
      voltarTrilha: 'Volver al sendero',
      rotuloCena: 'Parada {n} · Escena',
      rotuloDesafio: 'Parada {n} · Desafío',
      rotuloFeedback: 'Parada {n} · Comentario',
      semCena: 'Esta parada no tiene escena.',
      continuar: 'Continuar',
      verificar: 'Comprobar',
      verdadeiro: 'Verdadero',
      falso: 'Falso',
      lacuna: 'Hueco {n}',
      associacaoAria: 'Relación para {texto}',
      selecione: 'Selecciona…',
      digiteResposta: 'Escribe tu respuesta',
      resposta: 'Respuesta',
      frasesAcerto: ['¡Muy bien!', '¡Genial!', '¡Eso es!', '¡Excelente!'],
      respostaCorreta: 'Respuesta correcta.',
      anuncioErro: 'Respuesta incorrecta. Perdiste una vida.',
      naoFoiDessaVez: 'Esta vez no…',
      respostaIncorreta: 'Respuesta incorrecta',
      perdeuVida: 'Perdiste una vida.',
      resta_1: 'Te queda 1.',
      resta_n: 'Te quedan {n}.',
      vidasAcabaramAnuncio: 'Te quedaste sin vidas.',
      vidasAcabaram: 'Te quedaste sin vidas',
      reverCena: 'Volver a ver la escena',
      tentarNovo: 'Intentar de nuevo',
      ganhouVidas: 'Lee la escena con atención e inténtalo otra vez. Ganaste {n} vidas nuevas.',
      localConcluido: 'Parada {n} completada.',
      regrasLocais_1: '{n} parada en el sendero',
      regrasLocais_n: '{n} paradas en el sendero',
      regrasVidas: '{n} vidas: cada error cuesta una',
      regrasAcerte: 'Acierta el desafío para desbloquear la siguiente parada',
      continuarParei: 'Seguir donde lo dejé',
      comecarTrilha: 'Empezar el sendero',
      escolhaTitulo: 'Elige tu personaje',
      escolhaAviso: 'Elige un personaje para empezar.',
      escolhaVai: '{nome} recorrerá el sendero contigo.',
      fimParabens: '¡Felicidades! Completaste el sendero.',
      fimConcluiu: '¡Completaste el sendero!',
      fimAcertou: 'Acertaste el {n}% de las preguntas.',
      fimErros: 'Los errores pasan; lo importante es aprender de ellos. ¿Qué tal jugar otra vez?',
      porcentagem: '{n}%',
      locais_1: 'parada',
      locais_n: 'paradas',
      erros_1: 'error',
      erros_n: 'errores',
      trilhaConcluida: 'Sendero completado',
      verTrilha: 'Ver el sendero',
      jogarNovo: 'Jugar otra vez',
      anuncioFim: 'Sendero completado. Nota: {n}%.',
      naoCarregou: 'No se pudo cargar el juego.',
      semLocais: 'Este juego aún no tiene paradas marcadas en el mapa.',
      // aviso de licença (telas de apresentação e final); {licenca} vira o link para a licença
      licencaComAutor: '“{titulo}”, de {autor}, está bajo la licencia {licenca}.',
      licencaSemAutor: '“{titulo}” está bajo la licencia {licenca}.',
      licencaSelo: 'Licencia CC BY-NC-SA 4.0'
    },
    fr: {
      jogo: 'Jeu',
      progressoAria: 'Progression sur le parcours',
      progresso: '{feitos} sur {total}',
      vidas_1: '{n} vie',
      vidas_n: '{n} vies',
      local: 'Étape {n}',
      localConcluidoAria: 'Étape {n}, terminée. Revoir la scène',
      localComecarAria: 'Étape {n} : commencer',
      localBloqueadoAria: 'Étape {n}, verrouillée',
      comecar: 'Commencer',
      dicaContinuar: 'Touche l\'étape en surbrillance pour continuer le parcours.',
      dicaConcluida: 'Parcours terminé ! Touche une étape pour revoir sa scène.',
      voltarTrilha: 'Retour au parcours',
      rotuloCena: 'Étape {n} · Scène',
      rotuloDesafio: 'Étape {n} · Défi',
      rotuloFeedback: 'Étape {n} · Commentaire',
      semCena: 'Cette étape n\'a pas de scène.',
      continuar: 'Continuer',
      verificar: 'Vérifier',
      verdadeiro: 'Vrai',
      falso: 'Faux',
      lacuna: 'Trou {n}',
      associacaoAria: 'Association pour {texto}',
      selecione: 'Choisis…',
      digiteResposta: 'Écris ta réponse',
      resposta: 'Réponse',
      frasesAcerto: ['Très bien !', 'Bravo !', 'C\'est ça !', 'Excellent !'],
      respostaCorreta: 'Bonne réponse.',
      anuncioErro: 'Mauvaise réponse. Tu as perdu une vie.',
      naoFoiDessaVez: 'Pas cette fois…',
      respostaIncorreta: 'Mauvaise réponse',
      perdeuVida: 'Tu as perdu une vie.',
      resta_1: 'Il t\'en reste 1.',
      resta_n: 'Il t\'en reste {n}.',
      vidasAcabaramAnuncio: 'Tu n\'as plus de vies.',
      vidasAcabaram: 'Tu n\'as plus de vies',
      reverCena: 'Revoir la scène',
      tentarNovo: 'Réessayer',
      ganhouVidas: 'Lis bien la scène et réessaie. Tu gagnes {n} nouvelles vies.',
      localConcluido: 'Étape {n} terminée.',
      regrasLocais_1: '{n} étape sur le parcours',
      regrasLocais_n: '{n} étapes sur le parcours',
      regrasVidas: '{n} vies : chaque erreur en coûte une',
      regrasAcerte: 'Réussis le défi pour débloquer l\'étape suivante',
      continuarParei: 'Reprendre où j\'en étais',
      comecarTrilha: 'Commencer le parcours',
      escolhaTitulo: 'Choisis ton personnage',
      escolhaAviso: 'Choisis un personnage pour commencer.',
      escolhaVai: '{nome} va faire le parcours avec toi.',
      fimParabens: 'Félicitations ! Tu as terminé le parcours.',
      fimConcluiu: 'Tu as terminé le parcours !',
      fimAcertou: 'Tu as réussi {n} % des questions.',
      fimErros: 'Les erreurs arrivent, l\'important est d\'en tirer des leçons. Et si tu rejouais ?',
      porcentagem: '{n} %',
      locais_1: 'étape',
      locais_n: 'étapes',
      erros_1: 'erreur',
      erros_n: 'erreurs',
      trilhaConcluida: 'Parcours terminé',
      verTrilha: 'Voir le parcours',
      jogarNovo: 'Rejouer',
      anuncioFim: 'Parcours terminé. Note : {n} %.',
      naoCarregou: 'Impossible de charger le jeu.',
      semLocais: 'Ce jeu n\'a encore aucune étape marquée sur la carte.',
      // aviso de licença (telas de apresentação e final); {licenca} vira o link para a licença
      licencaComAutor: '«\u00a0{titulo}\u00a0», de {autor}, est mis à disposition selon les termes de la licence {licenca}.',
      licencaSemAutor: '«\u00a0{titulo}\u00a0» est mis à disposition selon les termes de la licence {licenca}.',
      licencaSelo: 'Licence CC BY-NC-SA 4.0'
    }
  };

  var idioma = 'pt';

  function idiomaValido(v) {
    return IDIOMAS.indexOf(v) >= 0;
  }

  // Decide o idioma do jogo e ajusta o atributo lang da página.
  function definirIdioma() {
    var escolhido = window.game && window.game.idioma;
    if (!idiomaValido(escolhido)) {
      escolhido = null;
      try { escolhido = window.localStorage.getItem('talesludos-idioma'); } catch (e) { /* sem acesso */ }
    }
    idioma = idiomaValido(escolhido) ? escolhido : 'pt';
    document.documentElement.lang = LANG_HTML[idioma];
  }

  function textoBruto(chave) {
    var s = TEXTOS[idioma][chave];
    return s == null ? TEXTOS.pt[chave] : s;
  }

  // Texto traduzido, com {parametros} substituídos.
  function t(chave, params) {
    var s = textoBruto(chave);
    if (s == null) return chave;
    s = String(s);
    // francês: espaço inseparável antes de ! ? : ; % (só no texto do dicionário, não nos parâmetros)
    if (idioma === 'fr') s = s.replace(/ ([!?:;%])/g, ' $1');
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return params && params[k] != null ? String(params[k]) : m;
    });
  }

  // Singular ou plural conforme n (o francês usa o singular também para 0). {n} recebe n.
  function tn(chave, n, params) {
    var p = { n: n };
    for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) p[k] = params[k];
    var um = n === 1 || (idioma === 'fr' && n === 0);
    return t(chave + (um ? '_1' : '_n'), p);
  }

  // Lista traduzida (ex.: frases de acerto).
  function tLista(chave) {
    var l = textoBruto(chave) || [];
    return idioma === 'fr' ? l.map(function (s) { return s.replace(/ ([!?:;%])/g, ' $1'); }) : l;
  }

  // ---------------------------------------------------------------------------------------
  // Ícones (SVG em linha)
  // ---------------------------------------------------------------------------------------
  var ICONE = {
    coracao: '<svg class="tl-coracao" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.5 1.1 4.2 2.3.7-1.2 2.1-2.3 4.2-2.3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>',
    certo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    errado: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>',
    cadeado: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    fechar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    estrela: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l2.9 6.4 7 .8-5.2 4.7 1.5 6.9L12 17.1l-6.2 3.5 1.5-6.9L2.1 9l7-.8z"/></svg>',
    trofeu: '<svg class="tl-trofeu" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#5a3aba"/><path d="M32 24h32v10c0 10-7 18-16 18s-16-8-16-18z" fill="#e57145"/><path d="M32 28h-8c0 8 4 13 10 14M64 28h8c0 8-4 13-10 14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M44 52h8v10h-8z" fill="#fff"/><rect x="34" y="62" width="28" height="8" rx="3" fill="#fff"/></svg>'
  };

  // ---------------------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------------------
  function el(tag, classe, html) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function texto(tag, classe, conteudo) {
    var e = el(tag, classe);
    e.textContent = conteudo;
    return e;
  }

  function botao(rotulo, classe, acao) {
    var b = el('button', 'tl-botao ' + (classe || ''));
    b.type = 'button';
    b.innerHTML = rotulo;
    if (acao) b.addEventListener('click', acao);
    return b;
  }

  function normalizar(s) {
    return String(s == null ? '' : s)
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function embaralhar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function semHtml(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').trim();
  }

  // ---------------------------------------------------------------------------------------
  // Dados do jogo
  // ---------------------------------------------------------------------------------------
  var jogo, locais, imagemMapa;
  var estado = { feitos: 0, erros: 0, vidas: VIDAS, personagem: null };

  function personagemValido(id) {
    return PERSONAGENS.some(function (p) { return p.id === id; });
  }

  // Troca o personagem do jogo (mapa e reações) e já carrega os sprites dele.
  function usarPersonagem(id) {
    if (!personagemValido(id)) return;
    estado.personagem = id;
    PERSONAGENS.forEach(function (p) { document.body.classList.remove('tl-p-' + p.id); });
    document.body.classList.add('tl-p-' + id);
    if (ui.personagem) ui.personagem.hidden = false;
    ['idle', 'walk', 'alegre', 'triste'].forEach(function (a) {
      new Image().src = 'media/personagens/' + id + '/' + a + '.png';
    });
  }

  function cenaDe(i) {
    var id = locais[i].id;
    var s = (jogo.scenes || []).filter(function (c) { return c.id == id; })[0];
    if (!s) return null;
    // Cena vazia (o editor do Quill deixa "<p><br></p>") conta como sem cena.
    var temConteudo = semHtml(s.content) !== '' || /<img|<iframe|<video/i.test(s.content || '');
    return temConteudo ? s : null;
  }

  function desafioDe(i) {
    var id = locais[i].id;
    return (jogo.challenges || []).filter(function (c) { return c.id == id; })[0] || null;
  }

  function nota() {
    if (!locais.length) return 0;
    return Math.round(Math.max(0, 1 - estado.erros / locais.length) * 100);
  }

  // ---------------------------------------------------------------------------------------
  // Estrutura da página
  // ---------------------------------------------------------------------------------------
  var ui = {};

  function montar() {
    document.title = jogo.title || 'Tales Ludos';
    var app = el('div', 'tl-app');

    // barra superior
    var topo = el('header', 'tl-topo');
    var logo = el('img');
    logo.src = 'media/tales-ludos.svg';
    logo.alt = 'Tales Ludos';
    topo.appendChild(logo);
    topo.appendChild(texto('h1', '', jogo.title || t('jogo')));
    var prog = el('div', 'tl-progresso');
    ui.barra = el('span');
    var barra = el('div', 'tl-barra');
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-label', t('progressoAria'));
    barra.setAttribute('aria-valuemin', '0');
    barra.setAttribute('aria-valuemax', String(locais.length));
    barra.appendChild(ui.barra);
    ui.barraEl = barra;
    prog.appendChild(barra);
    ui.progressoTexto = el('span', 'tl-progresso-texto');
    prog.appendChild(ui.progressoTexto);
    topo.appendChild(prog);
    ui.vidas = el('div', 'tl-vidas');
    topo.appendChild(ui.vidas);
    app.appendChild(topo);

    // mapa com a trilha
    var palco = el('main', 'tl-palco');
    ui.mapa = el('div', 'tl-mapa');
    var img = el('img');
    img.src = imagemMapa;
    img.alt = '';
    ui.mapa.appendChild(img);
    var svgNs = 'http://www.w3.org/2000/svg';
    ui.svg = document.createElementNS(svgNs, 'svg');
    ui.svg.setAttribute('viewBox', '0 0 100 100');
    ui.svg.setAttribute('preserveAspectRatio', 'none');
    ui.svg.setAttribute('aria-hidden', 'true');
    ui.mapa.appendChild(ui.svg);
    ui.personagem = el('div', 'tl-personagem');
    ui.sprite = el('div', 'tl-sprite');
    ui.personagem.appendChild(ui.sprite);
    ui.personagem.hidden = !estado.personagem; // aparece quando o jogador escolhe
    ui.mapa.appendChild(ui.personagem);
    palco.appendChild(ui.mapa);
    ui.dica = el('p', 'tl-dica');
    palco.appendChild(ui.dica);
    app.appendChild(palco);

    ui.aviso = el('div', 'tl-sr');
    ui.aviso.setAttribute('aria-live', 'polite');
    app.appendChild(ui.aviso);

    document.body.appendChild(app);
  }

  function anunciar(msg) {
    ui.aviso.textContent = '';
    setTimeout(function () { ui.aviso.textContent = msg; }, 50);
  }

  function desenharVidas(alvo, perdeu) {
    alvo.innerHTML = '';
    alvo.setAttribute('aria-label', tn('vidas', estado.vidas));
    alvo.setAttribute('role', 'img');
    for (var k = 0; k < VIDAS; k++) {
      var c = el('span', '', ICONE.coracao).firstChild;
      if (k >= estado.vidas) c.classList.add('tl-vazio');
      if (perdeu && k === estado.vidas) c.classList.add('tl-perdeu');
      alvo.appendChild(c);
    }
  }

  function atualizarTopo(perdeu) {
    var n = locais.length;
    ui.barra.style.width = (n ? (estado.feitos / n) * 100 : 0) + '%';
    ui.barraEl.setAttribute('aria-valuenow', String(estado.feitos));
    ui.progressoTexto.textContent = t('progresso', { feitos: estado.feitos, total: n });
    desenharVidas(ui.vidas, perdeu);
  }

  // ---------------------------------------------------------------------------------------
  // Trilha
  // ---------------------------------------------------------------------------------------
  function pos(i) {
    return { x: locais[i].x * 100, y: locais[i].y * 100 };
  }

  function desenharTrilha() {
    var svgNs = 'http://www.w3.org/2000/svg';
    ui.svg.innerHTML = '';
    for (var k = 0; k < locais.length - 1; k++) {
      var a = pos(k), b = pos(k + 1);
      var d = 'M' + a.x + ' ' + a.y + ' L' + b.x + ' ' + b.y;
      var borda = document.createElementNS(svgNs, 'path');
      borda.setAttribute('d', d);
      borda.setAttribute('class', 'tl-caminho-borda');
      ui.svg.appendChild(borda);
      var linha = document.createElementNS(svgNs, 'path');
      linha.setAttribute('d', d);
      linha.setAttribute('class', 'tl-caminho' + (k < estado.feitos ? ' tl-feito' : ''));
      ui.svg.appendChild(linha);
    }

    Array.prototype.slice.call(ui.mapa.querySelectorAll('.tl-no, .tl-balao')).forEach(function (n) {
      n.parentNode.removeChild(n);
    });

    locais.forEach(function (_, i) {
      var p = pos(i);
      var no = el('button', 'tl-no');
      no.type = 'button';
      no.style.left = p.x + '%';
      no.style.top = p.y + '%';
      if (i < estado.feitos) {
        no.innerHTML = ICONE.certo;
        no.setAttribute('aria-label', t('localConcluidoAria', { n: i + 1 }));
        no.addEventListener('click', function () { abrirLicao(i, true); });
      } else if (i === estado.feitos) {
        no.classList.add('tl-atual');
        no.textContent = String(i + 1);
        no.setAttribute('aria-label', t('localComecarAria', { n: i + 1 }));
        no.addEventListener('click', function () { abrirLicao(i, false); });
        var balao = texto('button', 'tl-balao', estado.feitos === 0 ? t('comecar') : t('local', { n: i + 1 }));
        balao.type = 'button';
        balao.tabIndex = -1;
        balao.style.left = p.x + '%';
        balao.style.top = p.y + '%';
        if (p.y < 22) balao.classList.add('tl-abaixo');
        balao.addEventListener('click', function () { abrirLicao(i, false); });
        ui.mapa.appendChild(balao);
        ui.noAtual = no;
      } else {
        no.classList.add('tl-bloqueado');
        no.innerHTML = ICONE.cadeado;
        no.setAttribute('aria-label', t('localBloqueadoAria', { n: i + 1 }));
        no.setAttribute('aria-disabled', 'true');
      }
      ui.mapa.appendChild(no);
    });

    ui.dica.textContent = estado.feitos < locais.length
      ? t('dicaContinuar')
      : t('dicaConcluida');
    atualizarTopo(false);
  }

  // Lado do nó em que o personagem fica parado (em tamanhos do boneco; ver .tl-personagem no CSS).
  var LADO_ESQ = -0.72, LADO_DIR = 0.72;
  var caminhada = null; // { quadro: id do requestAnimationFrame }

  function ladoDe(p) {
    return p.x < 15 ? LADO_DIR : LADO_ESQ;
  }

  function semMovimento() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function pararCaminhada() {
    if (!caminhada) return;
    cancelAnimationFrame(caminhada.quadro);
    caminhada = null;
    var pers = ui.personagem;
    pers.classList.remove('tl-andando');
    pers.style.removeProperty('--desloc');
    ui.sprite.style.backgroundPosition = '';
  }

  function posicionarPersonagem(i) {
    pararCaminhada();
    var p = pos(Math.min(i, locais.length - 1));
    ui.personagem.classList.toggle('tl-direita', ladoDe(p) === LADO_DIR);
    ui.personagem.style.left = p.x + '%';
    ui.personagem.style.top = p.y + '%';
  }

  // Personagem caminha do local i ao local i + 1, em velocidade constante (com uma pequena
  // aceleração na saída e freada na chegada). O quadro do sprite acompanha a distância
  // percorrida, para os passos combinarem com o deslocamento.
  function caminhar(i, depois) {
    if (i + 1 >= locais.length) { depois(); return; }
    var a = pos(i), b = pos(i + 1);
    if (semMovimento()) { posicionarPersonagem(i + 1); depois(); return; }
    pararCaminhada();

    var pers = ui.personagem;
    var tam = pers.offsetHeight || 80;
    var larg = ui.mapa.clientWidth, alt = ui.mapa.clientHeight;
    var ladoA = ladoDe(a), ladoB = ladoDe(b);
    // posição real (px) dos pés no início e no fim, incluindo o lado do nó
    var xa = a.x / 100 * larg + ladoA * tam, xb = b.x / 100 * larg + ladoB * tam;
    var dx = xb - xa, dy = (b.y - a.y) / 100 * alt;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 1) { posicionarPersonagem(i + 1); depois(); return; }

    var passada = tam * 0.8; // distância percorrida em um ciclo completo do sprite (8 quadros)
    var duracao = Math.min(3.2, Math.max(0.9, dist / (tam * 1.25))); // segundos
    var rampa = Math.min(0.3, duracao * 0.2);
    var vmax = 1 / (duracao - rampa);
    // fração do caminho já percorrida no instante t (perfil de velocidade trapezoidal)
    function fracao(t) {
      if (t <= 0) return 0;
      if (t >= duracao) return 1;
      if (t < rampa) return vmax * t * t / (2 * rampa);
      if (t > duracao - rampa) return 1 - vmax * (duracao - t) * (duracao - t) / (2 * rampa);
      return vmax * (rampa / 2 + (t - rampa));
    }

    pers.classList.remove('tl-direita');
    pers.classList.toggle('tl-esquerda', dx < 0);
    pers.classList.add('tl-andando');
    var inicio = null;
    caminhada = {};
    function quadro(agora) {
      if (inicio == null) inicio = agora;
      var f = fracao((agora - inicio) / 1000);
      pers.style.left = (a.x + (b.x - a.x) * f) + '%';
      pers.style.top = (a.y + (b.y - a.y) * f) + '%';
      pers.style.setProperty('--desloc', String(ladoA + (ladoB - ladoA) * f));
      var n = Math.floor((f * dist / passada) * 8) % 8;
      ui.sprite.style.backgroundPosition = (100 * n / 7) + '% 0';
      if (f < 1) { caminhada.quadro = requestAnimationFrame(quadro); return; }
      caminhada = null;
      pers.classList.remove('tl-andando');
      pers.style.removeProperty('--desloc');
      pers.classList.toggle('tl-direita', ladoB === LADO_DIR);
      ui.sprite.style.backgroundPosition = '';
      depois();
    }
    caminhada.quadro = requestAnimationFrame(quadro);
  }

  // ---------------------------------------------------------------------------------------
  // Lição: cena e desafio de um local
  // ---------------------------------------------------------------------------------------
  var licao = null; // { i, revisao, fase, desafio, ui... }

  function abrirLicao(i, revisao) {
    var cena = cenaDe(i);
    var desafio = desafioDe(i);
    licao = { i: i, revisao: revisao, cena: cena, desafio: desafio };

    var tela = el('section', 'tl-licao');
    tela.setAttribute('role', 'dialog');
    tela.setAttribute('aria-modal', 'true');
    tela.setAttribute('aria-label', t('local', { n: i + 1 }));

    var topo = el('div', 'tl-licao-topo');
    var fechar = el('button', 'tl-fechar', ICONE.fechar);
    fechar.type = 'button';
    fechar.setAttribute('aria-label', t('voltarTrilha'));
    fechar.addEventListener('click', fecharLicao);
    topo.appendChild(fechar);
    var barra = el('div', 'tl-barra');
    licao.barra = el('span');
    barra.appendChild(licao.barra);
    topo.appendChild(barra);
    licao.vidas = el('div', 'tl-vidas');
    topo.appendChild(licao.vidas);
    tela.appendChild(topo);

    licao.corpo = el('div', 'tl-licao-corpo');
    tela.appendChild(licao.corpo);
    licao.rodape = el('div', 'tl-licao-rodape');
    tela.appendChild(licao.rodape);

    document.body.appendChild(tela);
    licao.tela = tela;
    document.addEventListener('keydown', teclaLicao);

    if (cena || revisao || !desafio) mostrarCena();
    else mostrarDesafio();
  }

  function fecharLicao() {
    if (!licao) return;
    // Fechar durante a festa conta como continuar (a resposta já foi aceita).
    if (licao.reacao && licao.reacao.aoFechar) { licao.reacao.aoFechar(); return; }
    fimReacao();
    document.removeEventListener('keydown', teclaLicao);
    licao.tela.parentNode.removeChild(licao.tela);
    licao = null;
    atualizarTopo(false);
    if (ui.noAtual && document.body.contains(ui.noAtual)) ui.noAtual.focus();
  }

  function teclaLicao(ev) {
    if (!licao) return;
    if (ev.key === 'Escape') { fecharLicao(); return; }
    if (ev.key === 'Enter' && licao.principal && !licao.principal.disabled &&
        ev.target.tagName !== 'BUTTON' && ev.target.tagName !== 'SELECT') {
      ev.preventDefault();
      licao.principal.click();
    }
  }

  function progressoLicao(etapa) {
    var total = (licao.cena ? 1 : 0) + (licao.desafio ? 1 : 0) || 1;
    licao.barra.style.width = Math.min(100, (etapa / total) * 100) + '%';
    desenharVidas(licao.vidas, false);
  }

  function rodape(classe, conteudoEsq, botoes) {
    var r = licao.rodape;
    r.className = 'tl-licao-rodape' + (classe ? ' ' + classe : '');
    r.innerHTML = '';
    var dentro = el('div', 'tl-licao-rodape-dentro');
    if (conteudoEsq) dentro.appendChild(conteudoEsq);
    var acoes = el('div', 'tl-acoes');
    botoes.forEach(function (b) { acoes.appendChild(b); });
    dentro.appendChild(acoes);
    r.appendChild(dentro);
    licao.principal = botoes[botoes.length - 1];
  }

  function mostrarCena() {
    licao.fase = 'cena';
    progressoLicao(0);
    var c = licao.corpo;
    c.innerHTML = '';
    c.scrollTop = 0;
    c.appendChild(texto('span', 'tl-rotulo', t('rotuloCena', { n: licao.i + 1 })));
    var conteudo = el('div', 'tl-conteudo', licao.cena ? licao.cena.content : '<p>' + t('semCena') + '</p>');
    c.appendChild(conteudo);

    if (licao.revisao) {
      rodape('', null, [botao(t('voltarTrilha'), '', fecharLicao)]);
    } else if (licao.desafio) {
      rodape('', null, [botao(t('continuar'), '', mostrarDesafio)]);
    } else {
      rodape('', null, [botao(t('continuar'), '', concluirLocal)]);
    }
    licao.principal.focus();
  }

  // Monta o desafio. Cada tipo devolve { resposta(): valor|null, corrigir(): boolean }.
  function mostrarDesafio() {
    licao.fase = 'desafio';
    progressoLicao(licao.cena ? 1 : 0);
    var d = licao.desafio;
    var c = licao.corpo;
    c.innerHTML = '';
    c.scrollTop = 0;
    c.appendChild(texto('span', 'tl-rotulo tl-rotulo-desafio', t('rotuloDesafio', { n: licao.i + 1 })));

    var tipo = Number(d.type);
    var area = el('div');
    c.appendChild(area);
    var verificar = botao(t('verificar'), 'tl-botao-laranja', verificarResposta);
    var mudou = function () { verificar.disabled = licao.ctrl.resposta() == null; };

    if (tipo === 2) licao.ctrl = desafioEscolha(area, d, mudou);
    else if (tipo === 3) licao.ctrl = desafioLacunas(area, d, mudou);
    else if (tipo === 4) licao.ctrl = desafioAssociacao(area, d, mudou);
    else if (tipo === 5) licao.ctrl = desafioRespostaCurta(area, d, mudou);
    else licao.ctrl = desafioVerdadeiroFalso(area, d, mudou);

    rodape('', null, [verificar]);
    verificar.disabled = true;
    var primeiro = area.querySelector('input, select, .tl-opcao');
    if (primeiro) primeiro.focus();
  }

  function grupoOpcoes(area, itens, duas, mudou) {
    var lista = el('div', 'tl-opcoes' + (duas ? ' tl-duas' : ''));
    lista.setAttribute('role', 'radiogroup');
    var escolhido = null;
    var botoes = itens.map(function (item, k) {
      var b = el('button', 'tl-opcao');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.appendChild(texto('span', 'tl-letra', String.fromCharCode(65 + k)));
      b.appendChild(texto('span', '', item.rotulo));
      b.addEventListener('click', function () {
        escolhido = item.valor;
        botoes.forEach(function (o) { o.setAttribute('aria-checked', o === b ? 'true' : 'false'); });
        mudou();
      });
      lista.appendChild(b);
      return b;
    });
    area.appendChild(lista);
    return {
      valor: function () { return escolhido; },
      marcar: function (certo) {
        botoes.forEach(function (o) {
          if (o.getAttribute('aria-checked') === 'true') o.classList.add(certo ? 'tl-certa' : 'tl-errada');
          o.disabled = true;
        });
      }
    };
  }

  function desafioVerdadeiroFalso(area, d, mudou) {
    area.appendChild(el('div', 'tl-conteudo tl-pergunta', d.content || ''));
    var g = grupoOpcoes(area, [{ rotulo: t('verdadeiro'), valor: true }, { rotulo: t('falso'), valor: false }], true, mudou);
    return {
      resposta: g.valor,
      corrigir: function () {
        var ok = g.valor() === !!d.correct;
        g.marcar(ok);
        return ok;
      }
    };
  }

  function desafioEscolha(area, d, mudou) {
    area.appendChild(el('div', 'tl-conteudo tl-pergunta', d.content || ''));
    var itens = [];
    (d.options || []).forEach(function (o, k) {
      if (o && String(o.text || '').trim() !== '') itens.push({ rotulo: o.text, valor: k });
    });
    var g = grupoOpcoes(area, itens, false, mudou);
    return {
      resposta: g.valor,
      corrigir: function () {
        var ok = g.valor() === Number(d.correctOptionIndex);
        g.marcar(ok);
        return ok;
      }
    };
  }

  function desafioLacunas(area, d, mudou) {
    var respostas = [];
    var html = String(d.content || '').replace(/\$(.*?)\$/g, function (_, palavra) {
      respostas.push(semHtml(palavra));
      return '<input type="text" class="tl-lacuna" autocomplete="off" aria-label="' + t('lacuna', { n: respostas.length }) + '">';
    });
    area.appendChild(el('div', 'tl-conteudo tl-pergunta', html));
    var campos = Array.prototype.slice.call(area.querySelectorAll('.tl-lacuna'));
    campos.forEach(function (c) { c.addEventListener('input', mudou); });
    return {
      resposta: function () {
        return campos.every(function (c) { return c.disabled || c.value.trim() !== ''; }) ? true : null;
      },
      corrigir: function () {
        var ok = true;
        campos.forEach(function (c, k) {
          var certo = normalizar(c.value) === normalizar(respostas[k]);
          c.classList.toggle('tl-certa', certo);
          c.classList.toggle('tl-errada', !certo);
          if (certo) c.disabled = true;
          else ok = false;
        });
        return ok;
      }
    };
  }

  function desafioAssociacao(area, d, mudou) {
    if (d.content && semHtml(d.content)) area.appendChild(el('div', 'tl-conteudo tl-pergunta', d.content));
    var pares = (d.associations || []).filter(function (a) {
      return String(a.text || '').trim() !== '' && String(a.associated || '').trim() !== '';
    });
    var alvos = embaralhar(pares.map(function (a) { return a.associated; }));
    var caixa = el('div', 'tl-associacao');
    var seletores = pares.map(function (p, k) {
      var linha = el('div');
      linha.appendChild(texto('div', 'tl-item', p.text));
      linha.appendChild(texto('span', 'tl-seta', '→'));
      var s = el('select');
      s.setAttribute('aria-label', t('associacaoAria', { texto: p.text }));
      s.appendChild(texto('option', '', t('selecione'))).value = '';
      alvos.forEach(function (a) { s.appendChild(texto('option', '', a)).value = a; });
      s.addEventListener('change', mudou);
      linha.appendChild(s);
      caixa.appendChild(linha);
      return s;
    });
    area.appendChild(caixa);
    return {
      resposta: function () {
        return seletores.every(function (s) { return s.value !== ''; }) ? true : null;
      },
      corrigir: function () {
        var ok = true;
        seletores.forEach(function (s, k) {
          var certo = s.value === pares[k].associated;
          s.classList.toggle('tl-certa', certo);
          s.classList.toggle('tl-errada', !certo);
          if (certo) s.disabled = true;
          else ok = false;
        });
        return ok;
      }
    };
  }

  function desafioRespostaCurta(area, d, mudou) {
    area.appendChild(el('div', 'tl-conteudo tl-pergunta', d.content || ''));
    var campo = el('input', 'tl-campo');
    campo.type = 'text';
    campo.autocomplete = 'off';
    campo.placeholder = t('digiteResposta');
    campo.setAttribute('aria-label', t('resposta'));
    campo.addEventListener('input', mudou);
    area.appendChild(campo);
    return {
      resposta: function () { return campo.value.trim() !== '' ? campo.value : null; },
      corrigir: function () {
        var ok = normalizar(campo.value) === normalizar(d.answer);
        campo.classList.toggle('tl-certa', ok);
        campo.classList.toggle('tl-errada', !ok);
        campo.disabled = true;
        return ok;
      }
    };
  }

  function resultado(icone, titulo, detalhe) {
    var r = el('div', 'tl-resultado');
    r.appendChild(el('div', 'tl-resultado-icone', icone));
    var caixa = el('div');
    caixa.appendChild(texto('strong', '', titulo));
    if (detalhe) caixa.appendChild(texto('span', '', detalhe));
    r.appendChild(caixa);
    return r;
  }

  // ---------------------------------------------------------------------------------------
  // Reação do personagem ao resultado (festa ou tristeza)
  // ---------------------------------------------------------------------------------------
  var CORES_ESTRELA = ['#e57145', '#5a3aba', '#f5b83d', '#f39a75', '#8c6be0'];

  // Mostra o personagem reagindo no lugar do corpo da lição. Devolve a função que encerra a
  // reação e chama "seguir"; com "espera" (ms) ela é chamada sozinha depois desse tempo.
  // "fecharSegue": fechar a lição durante a reação também chama "seguir".
  function reagir(festa, titulo, espera, seguir, fecharSegue) {
    var l = licao;
    fimReacao();
    var r = el('div', 'tl-reacao ' + (festa ? 'tl-festeja' : 'tl-triste'));
    r.setAttribute('aria-hidden', 'true'); // o resultado é anunciado pelo rodapé e por anunciar()
    var palco = el('div', 'tl-reacao-palco');
    if (festa) {
      for (var k = 0; k < 10; k++) {
        var e = el('span', 'tl-estrela', ICONE.estrela);
        e.style.setProperty('--ang', (k * 30 + Math.random() * 14 - 7) + 'deg');
        e.style.setProperty('--dist', (95 + Math.random() * 45) + 'px');
        e.style.setProperty('--atraso', ((k % 3) * 0.4 + Math.random() * 0.15) + 's');
        e.style.setProperty('--t', (14 + Math.random() * 14) + 'px');
        e.style.setProperty('--cor', CORES_ESTRELA[k % CORES_ESTRELA.length]);
        palco.appendChild(e);
      }
    }
    palco.appendChild(el('div', 'tl-reacao-boneco'));
    r.appendChild(palco);
    r.appendChild(texto('p', 'tl-reacao-texto', titulo));
    l.tela.insertBefore(r, l.rodape);
    l.tela.classList.add('tl-com-reacao');

    var feito = false;
    function avancar() {
      if (feito || licao !== l) return;
      feito = true;
      fimReacao();
      seguir();
    }
    l.reacao = { el: r, timer: espera ? setTimeout(avancar, espera) : null, aoFechar: fecharSegue ? avancar : null };
    return avancar;
  }

  function fimReacao() {
    if (!licao || !licao.reacao) return;
    var r = licao.reacao;
    licao.reacao = null;
    clearTimeout(r.timer);
    if (r.el.parentNode) r.el.parentNode.removeChild(r.el);
    licao.tela.classList.remove('tl-com-reacao');
  }

  // Botão principal que avança sozinho: a barrinha mostra quanto falta.
  function botaoAuto(rotulo, classe, espera, acao) {
    var b = botao(rotulo, (classe || '') + ' tl-auto', acao);
    b.style.setProperty('--espera', espera + 'ms');
    return b;
  }

  // Encerra a reação antes de outra ação (botões secundários do rodapé).
  function depoisDaReacao(acao) {
    return function () { fimReacao(); acao(); };
  }

  function verificarResposta() {
    if (licao.ctrl.resposta() == null) return;
    var ok = licao.ctrl.corrigir();
    if (ok) {
      progressoLicao((licao.cena ? 1 : 0) + 1);
      anunciar(t('respostaCorreta'));
      var frases = tLista('frasesAcerto');
      var frase = frases[Math.floor(Math.random() * frases.length)];
      var esperaOk = 2400;
      var seguir = reagir(true, frase, esperaOk, concluirLocal, true);
      rodape('tl-ok', resultado(ICONE.certo, frase, t('respostaCorreta')),
        [botaoAuto(t('continuar'), '', esperaOk, seguir)]);
      licao.principal.focus();
      return;
    }

    estado.erros++;
    estado.vidas = Math.max(0, estado.vidas - 1);
    desenharVidas(licao.vidas, true);
    desenharVidas(ui.vidas, false);
    guardarProgresso();

    var feedback = String(licao.desafio.feedback || '').trim();

    if (estado.vidas > 0) {
      anunciar(t('anuncioErro'));
      // Depois da tristeza, vem o feedback do autor (se houver) e depois a cena de novo
      // (ou o desafio, se o local não tem cena).
      var esperaErro = 2800;
      var repetir = reagir(false, t('naoFoiDessaVez'), esperaErro,
        feedback ? function () { mostrarFeedback(feedback, botoesRepetir(false)); }
          : licao.cena ? mostrarCena : mostrarDesafio);
      var botoes = feedback ? [botaoAuto(t('continuar'), 'tl-botao-laranja', esperaErro, repetir)]
        : botoesRepetir(esperaErro, repetir);
      rodape('tl-erro', resultado(ICONE.errado, t('respostaIncorreta'),
        t('perdeuVida') + ' ' + tn('resta', estado.vidas)), botoes);
    } else {
      anunciar(t('vidasAcabaramAnuncio'));
      reagir(false, t('vidasAcabaram'), 0, function () {});
      var recomecar = function () {
        fimReacao();
        estado.vidas = VIDAS;
        desenharVidas(ui.vidas, false);
        guardarProgresso();
        if (licao.cena) mostrarCena(); else mostrarDesafio();
      };
      var rotulo = licao.cena ? t('reverCena') : t('tentarNovo');
      rodape('tl-erro', resultado(ICONE.coracao.replace('tl-coracao', 'tl-coracao tl-vazio'), t('vidasAcabaram'),
        t('ganhouVidas', { n: VIDAS })),
        [feedback
          ? botao(t('continuar'), 'tl-botao-laranja', depoisDaReacao(function () {
            mostrarFeedback(feedback, [botao(rotulo, 'tl-botao-laranja', recomecar)]);
          }))
          : botao(rotulo, 'tl-botao-laranja', recomecar)]);
    }
    licao.principal.focus();
  }

  // Botões para repetir a lição depois de um erro. Com "espera" (ms), o principal avança
  // sozinho chamando "repetir" (o fim da reação); sem ela, são botões comuns.
  function botoesRepetir(espera, repetir) {
    var principal = function (rotulo, acao) {
      return espera ? botaoAuto(rotulo, 'tl-botao-laranja', espera, repetir) : botao(rotulo, 'tl-botao-laranja', acao);
    };
    if (!licao.cena) return [principal(t('tentarNovo'), mostrarDesafio)];
    return [botao(t('tentarNovo'), 'tl-botao-claro', depoisDaReacao(mostrarDesafio)), principal(t('reverCena'), mostrarCena)];
  }

  // Feedback do autor para a resposta errada, antes de repetir a lição.
  function mostrarFeedback(feedback, botoes) {
    licao.fase = 'feedback';
    var c = licao.corpo;
    c.innerHTML = '';
    c.scrollTop = 0;
    c.appendChild(texto('span', 'tl-rotulo tl-rotulo-desafio', t('rotuloFeedback', { n: licao.i + 1 })));
    c.appendChild(texto('div', 'tl-conteudo tl-feedback', feedback));
    rodape('', null, botoes);
    anunciar(feedback);
    licao.principal.focus();
  }

  function concluirLocal() {
    var i = licao.i;
    fecharLicao();
    if (i !== estado.feitos) return;
    estado.feitos++;
    guardarProgresso();
    desenharTrilha();
    anunciar(t('localConcluido', { n: i + 1 }));
    caminhar(i, function () {
      if (estado.feitos >= locais.length) { fimDeJogo(); return; }
      // Ao chegar, a cena do próximo local abre sozinha (a menos que o jogador já a tenha aberto).
      setTimeout(function () {
        if (licao || document.querySelector('.tl-tela')) return;
        if (estado.feitos < locais.length) abrirLicao(estado.feitos, false);
      }, 350);
    });
  }

  // ---------------------------------------------------------------------------------------
  // Apresentação e fim
  // ---------------------------------------------------------------------------------------
  function telaCartao(titulo, corpo, botoes) {
    var tela = el('div', 'tl-tela');
    tela.setAttribute('role', 'dialog');
    tela.setAttribute('aria-modal', 'true');
    tela.setAttribute('aria-label', titulo);
    var cartao = el('div', 'tl-cartao');
    var topo = el('div', 'tl-cartao-topo');
    var logo = el('img');
    logo.src = 'media/tales-ludos.svg';
    logo.alt = '';
    topo.appendChild(logo);
    topo.appendChild(texto('h2', '', titulo));
    cartao.appendChild(topo);
    var c = el('div', 'tl-cartao-corpo');
    c.appendChild(corpo);
    cartao.appendChild(c);
    var r = el('div', 'tl-cartao-rodape');
    botoes.forEach(function (b) { r.appendChild(b); });
    cartao.appendChild(r);
    tela.appendChild(cartao);
    document.body.appendChild(tela);
    if (botoes.length) botoes[botoes.length - 1].focus();
    return tela;
  }

  // Aviso de licença CC BY-NC-SA 4.0 com o selo e o link para a licença na língua do jogo.
  // Título e autor entram como texto (não como HTML).
  var LICENCA_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.';
  var LICENCA_DEED = { pt: 'pt-br', en: 'en', es: 'es', fr: 'fr' };
  function avisoLicenca() {
    var url = LICENCA_URL + LICENCA_DEED[idioma];
    var p = el('p', 'tl-licenca');
    var selo = el('a');
    selo.href = url; selo.rel = 'license'; selo.target = '_blank';
    var img = el('img');
    img.src = 'media/cc-by-nc-sa.svg'; img.alt = t('licencaSelo'); img.width = 88; img.height = 31;
    selo.appendChild(img);
    p.appendChild(selo);
    var autor = String(jogo.author || '').trim();
    var frase = t(autor ? 'licencaComAutor' : 'licencaSemAutor', { titulo: jogo.title || t('jogo'), autor: autor });
    var partes = frase.split('{licenca}');
    var txt = el('span');
    txt.appendChild(document.createTextNode(partes[0]));
    var link = texto('a', '', 'CC BY-NC-SA 4.0');
    link.href = url; link.rel = 'license'; link.target = '_blank';
    txt.appendChild(link);
    txt.appendChild(document.createTextNode(partes[1] || ''));
    p.appendChild(txt);
    return p;
  }

  function apresentacao(retomando) {
    var corpo = el('div');
    corpo.appendChild(el('div', 'tl-conteudo', jogo.introduce || ''));
    var regras = el('div', 'tl-regras');
    regras.appendChild(texto('span', '', '📍 ' + tn('regrasLocais', locais.length)));
    regras.appendChild(texto('span', '', '❤ ' + t('regrasVidas', { n: VIDAS })));
    regras.appendChild(texto('span', '', '✓ ' + t('regrasAcerte')));
    corpo.appendChild(regras);
    var tela;
    var comecar = botao(retomando ? t('continuarParei') : t('comecarTrilha'), 'tl-botao-laranja', function () {
      if (!estado.personagem) return;
      tela.parentNode.removeChild(tela);
      guardarProgresso();
      if (ui.noAtual) ui.noAtual.focus();
    });
    corpo.appendChild(escolhaPersonagem(comecar));
    corpo.appendChild(avisoLicenca());
    tela = telaCartao(jogo.title || 'Tales Ludos', corpo, [comecar]);
    // Sem personagem escolhido, o foco vai para a escolha (o botão ainda está desativado).
    if (!estado.personagem) tela.querySelector('.tl-escolha-opcao').focus();
  }

  // Lista de personagens para o jogador escolher. O botão "comecar" só fica ativo depois da
  // escolha. Setas do teclado mudam a escolha (como num grupo de rádio).
  function escolhaPersonagem(comecar) {
    var caixa = el('div', 'tl-escolha');
    var titulo = texto('h3', '', t('escolhaTitulo'));
    titulo.id = 'tl-escolha-titulo';
    caixa.appendChild(titulo);
    var lista = el('div', 'tl-escolha-lista');
    lista.setAttribute('role', 'radiogroup');
    lista.setAttribute('aria-labelledby', titulo.id);
    var aviso = texto('p', 'tl-escolha-aviso', '');

    var opcoes = PERSONAGENS.map(function (p, k) {
      var b = el('button', 'tl-escolha-opcao tl-p-' + p.id);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.appendChild(el('span', 'tl-escolha-sprite')).setAttribute('aria-hidden', 'true');
      b.appendChild(texto('span', '', p.nome));
      b.addEventListener('click', function () { escolher(k); });
      b.addEventListener('keydown', function (ev) {
        var passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
        if (!passo) return;
        ev.preventDefault();
        var j = (k + passo + PERSONAGENS.length) % PERSONAGENS.length;
        escolher(j);
        opcoes[j].focus();
      });
      lista.appendChild(b);
      return b;
    });

    function marcar() {
      var atual = -1;
      opcoes.forEach(function (b, k) {
        var sim = PERSONAGENS[k].id === estado.personagem;
        if (sim) atual = k;
        b.setAttribute('aria-checked', sim ? 'true' : 'false');
      });
      // só um item do grupo entra no Tab: o escolhido (ou o primeiro)
      opcoes.forEach(function (b, k) { b.tabIndex = k === (atual < 0 ? 0 : atual) ? 0 : -1; });
      comecar.disabled = atual < 0;
      aviso.textContent = atual < 0
        ? t('escolhaAviso')
        : t('escolhaVai', { nome: PERSONAGENS[atual].nome });
    }

    function escolher(k) {
      usarPersonagem(PERSONAGENS[k].id);
      marcar();
    }

    marcar();
    caixa.appendChild(lista);
    caixa.appendChild(aviso);
    return caixa;
  }

  function fimDeJogo() {
    var n = nota();
    if (window.TLScorm) window.TLScorm.concluir(n);
    var corpo = el('div', 'tl-fim');
    corpo.appendChild(el('div', '', ICONE.trofeu));
    corpo.appendChild(texto('div', 'tl-fim-numero', t('porcentagem', { n: n })));
    corpo.appendChild(texto('h3', '', n > 50 ? t('fimParabens') : t('fimConcluiu')));
    corpo.appendChild(texto('p', '', n > 50
      ? t('fimAcertou', { n: n })
      : t('fimErros')));
    var det = el('div', 'tl-fim-detalhes');
    var a = el('div'); a.appendChild(texto('strong', '', String(locais.length))); a.appendChild(texto('span', '', tn('locais', locais.length)));
    var b = el('div'); b.appendChild(texto('strong', '', String(estado.erros))); b.appendChild(texto('span', '', tn('erros', estado.erros)));
    det.appendChild(a); det.appendChild(b);
    corpo.appendChild(det);
    corpo.appendChild(avisoLicenca());
    var tela;
    tela = telaCartao(t('trilhaConcluida'), corpo, [
      botao(t('verTrilha'), 'tl-botao-claro', function () { tela.parentNode.removeChild(tela); }),
      botao(t('jogarNovo'), 'tl-botao-laranja', function () {
        tela.parentNode.removeChild(tela);
        estado = { feitos: 0, erros: 0, vidas: VIDAS, personagem: estado.personagem };
        if (window.TLScorm) window.TLScorm.recomecar();
        desenharTrilha();
        posicionarPersonagem(0);
        apresentacao(false);
      })
    ]);
    anunciar(t('anuncioFim', { n: n }));
    if (n > 50) confete();
  }

  function confete() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = el('canvas', 'tl-confete');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var w = canvas.width = window.innerWidth;
    var h = canvas.height = window.innerHeight;
    var cores = ['#5a3aba', '#e57145', '#ffffff', '#eeeaf8', '#f39a75'];
    var pecas = [];
    for (var k = 0; k < 140; k++) {
      pecas.push({
        x: Math.random() * w, y: -20 - Math.random() * h * 0.6,
        vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3,
        r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.2,
        t: 6 + Math.random() * 6, cor: cores[k % cores.length]
      });
    }
    var inicio = performance.now();
    (function quadro(agora) {
      ctx.clearRect(0, 0, w, h);
      pecas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.cor;
        ctx.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2);
        ctx.restore();
      });
      if (agora - inicio < 4500) requestAnimationFrame(quadro);
      else canvas.parentNode.removeChild(canvas);
    })(inicio);
  }

  // ---------------------------------------------------------------------------------------
  // Progresso (SCORM)
  // ---------------------------------------------------------------------------------------
  function guardarProgresso() {
    if (window.TLScorm && estado.feitos < locais.length) window.TLScorm.guardar(estado);
  }

  function restaurar(salvo) {
    if (!salvo || typeof salvo !== 'object') return false;
    var f = Number(salvo.feitos), e = Number(salvo.erros), v = Number(salvo.vidas);
    if (!(f >= 0 && f < locais.length) || !(e >= 0) || !(v >= 1 && v <= VIDAS)) return false;
    estado = { feitos: Math.floor(f), erros: Math.floor(e), vidas: Math.floor(v), personagem: null };
    if (personagemValido(salvo.personagem)) usarPersonagem(salvo.personagem);
    return estado.feitos > 0 || estado.erros > 0;
  }

  // ---------------------------------------------------------------------------------------
  // Início
  // ---------------------------------------------------------------------------------------
  function iniciar() {
    jogo = window.game;
    definirIdioma();
    var mapa = document.getElementById('mapa');
    if (!jogo || !mapa) {
      document.body.appendChild(texto('p', 'tl-mensagem', t('naoCarregou')));
      return;
    }
    imagemMapa = mapa.src;
    locais = (jogo.marks && jogo.marks.coords) || [];

    var salvo = window.TLScorm ? window.TLScorm.iniciar() : null;
    var retomando = restaurar(salvo);

    montar();
    if (!locais.length) {
      ui.dica.textContent = t('semLocais');
      atualizarTopo(false);
      return;
    }
    desenharTrilha();
    posicionarPersonagem(estado.feitos);
    apresentacao(retomando);
  }

  window.TalesLudos = { iniciar: iniciar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
