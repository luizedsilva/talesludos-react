// Textos em português (língua padrão). As outras línguas seguem as mesmas chaves.
import Icon from '../components/Icon'

const BASE = import.meta.env.BASE_URL
const gif = name => `${BASE}images/instructions/${name}`

export default {
  meta: {
    description: 'Tales Ludos: crie jogos educacionais a partir de um mapa, direto no navegador e sem cadastro.'
  },
  language: { label: 'Idioma' },

  common: {
    notFound: 'Jogo não encontrado neste navegador',
    cancel: 'Cancelar',
    no: 'Não',
    yesDelete: 'Sim, excluir',
    // depois de exportar: o jogo envia a nota de 0 a 100 (SCORM); com Nota máxima 10 o Moodle mostraria 750%
    exportedMoodle: 'Jogo exportado. No Moodle, deixe a Nota máxima da atividade SCORM em 100: o jogo envia a nota de 0 a 100.',
    instructions: 'Instruções',
    back: 'Voltar',
    delete: 'Excluir'
  },

  header: { home: 'Página inicial', myGames: 'Meus jogos', newGame: 'Novo jogo' },

  notFound: {
    title: 'Página não encontrada',
    text: 'Este caminho não leva a nenhum lugar do mapa. Que tal voltar ao início?',
    home: 'Página inicial',
    myGames: 'Meus jogos'
  },

  // ---- página inicial ------------------------------------------------------
  home: {
    nav: {
      homeAria: 'Tales Ludos, página inicial',
      howItWorks: 'Como funciona',
      noSignup: 'Sem cadastro',
      manual: 'Manual',
      about: 'Sobre',
      name: 'O nome',
      cite: 'Como citar',
      online: 'TalesLudos online'
    },
    hero: {
      badge: 'Nova versão, 100% no navegador',
      title: <>Crie jogos educacionais <em>a partir de um mapa</em></>,
      lead:
        'Escolha uma imagem, marque os locais do percurso e, em cada um, apresente um conteúdo e um desafio. ' +
        'Sem instalar nada e sem criar conta.',
      example: 'Exemplo de jogo'
    },
    noSignup: {
      title: 'Não é preciso criar conta',
      text: (
        <>
          Nesta nova versão, o Tales Ludos funciona inteiramente no seu navegador, como o eXeLearning online.
          <strong> Os jogos são salvos localmente</strong>, no próprio navegador do seu computador: nada é enviado
          a um servidor, e por isso não há cadastro, login ou senha.
        </>
      ),
      note: (
        <>
          Se os dados do navegador forem limpos, os jogos guardados nele são apagados. Use <em>Salvar projeto em
          arquivo</em> para baixar um <code>.tlud</code> como cópia de segurança ou para continuar em outro
          computador.
        </>
      )
    },
    how: {
      eyebrow: 'Passo a passo',
      title: 'Como funciona',
      lead: 'Quatro etapas separam uma imagem de um jogo pronto para a sala de aula.',
      steps: [
        { title: 'Escolha o cenário', text: 'Defina o título, a apresentação e uma imagem de fundo: um mapa, uma planta, uma paisagem.' },
        { title: 'Marque os locais', text: 'Clique na imagem para traçar o percurso do jogo, local por local.' },
        { title: 'Crie cenas e desafios', text: 'Em cada local, apresente um conteúdo e proponha um desafio ao jogador.' },
        { title: 'Exporte e compartilhe', text: 'Baixe o jogo pronto e publique em qualquer site ou no Moodle (SCORM).' }
      ]
    },
    characters: {
      eyebrow: 'Personagens',
      title: 'Conheça a Cacá, a Bibi, o João e o Léo',
      text:
        'Antes de começar a trilha, o jogador escolhe quem vai acompanhá-lo. O personagem escolhido percorre ' +
        'o mapa local por local, comemora cada acerto e fica triste quando a resposta não está certa.',
      posesLabel: 'Pose dos personagens',
      poses: { idle: 'Espera', walk: 'Caminha', alegre: 'Comemora', triste: 'Fica triste' }
    },
    video: {
      eyebrow: 'Tutorial',
      title: 'Veja como criar um jogo',
      lead:
        'A construção do jogo “Noite estrelada de Van Gogh”: marcar os locais na pintura, criar cenas e ' +
        'desafios, jogar a trilha e exportar.',
      // arquivo em public/video/ (sem extensão); ver scripts/video-tutorial
      file: 'como-criar-um-jogo',
      languageNote: '',
      aria: 'Tutorial: como criar um jogo no Tales Ludos',
      fallback: 'Seu navegador não reproduz vídeos.',
      download: 'Baixe o vídeo'
    },
    manual: {
      title: 'Manual Tales Ludos',
      text: (
        <>
          Quer ir além do vídeo? O livro <em>Manual Tales Ludos</em>, publicado pela Pimenta Cultural, apresenta a
          ferramenta e orienta a criação de jogos educacionais passo a passo.
        </>
      ),
      button: 'Acessar o livro'
    },
    features: {
      eyebrow: 'Recursos',
      title: 'Por que usar',
      lead: 'Feito para professores: simples de aprender e livre para usar.',
      items: [
        { title: 'Sem cadastro', text: 'Abra e comece a criar. Não há login, senha ou conta.' },
        { title: 'Salvo no seu computador', text: 'Os jogos ficam no navegador e podem ser salvos em arquivo .tlud.' },
        { title: 'Nota no Moodle', text: 'O jogo exportado é um pacote SCORM 1.2 que envia a nota do aluno ao AVA.' },
        { title: 'Roda em qualquer lugar', text: 'HTML5 e JavaScript: computadores, tablets e smartphones.' },
        { title: 'Trilha com vidas', text: 'Os locais viram uma trilha: acerte o desafio para avançar, sem perder todas as vidas.' },
        { title: 'Gratuito e aberto', text: 'Desenvolvido na UNIFAL-MG, com o código disponível no GitHub.' }
      ]
    },
    about: {
      eyebrow: 'Sobre',
      title: 'Um projeto da UNIFAL-MG',
      text:
        'O Tales Ludos é uma ferramenta online de fácil aprendizado para construir jogos baseados em cenários, ' +
        'locais, personagens, animações e interações. Ele faz parte de um grupo de projetos da UNIFAL-MG que difunde ' +
        'metodologias ativas na construção e no compartilhamento de materiais para todas as modalidades e níveis ' +
        'de ensino.',
      // Valores do projeto, conforme o manual da marca.
      values: [
        { title: 'Colaboração', text: 'Nascido em um espaço universitário, o projeto é colaborativo dentro e fora dele.' },
        { title: 'Acolhedor', text: 'Quer se aproximar das pessoas, com uma identidade visual convidativa.' },
        { title: 'Disseminação', text: 'Cria, registra e valoriza materiais, e sobretudo dissemina conhecimento.' },
        { title: 'Acessível', text: 'É gratuito: mais colaboração e mais conhecimento compartilhado.' }
      ]
    },
    // Significado do nome: a tradução do latim e três sentidos que o reforçam.
    name: {
      eyebrow: 'O nome',
      title: <><em lang="la">Tales ludos</em>: “jogos assim”</>,
      text: (
        <>
          Em latim, <em lang="la">tales ludos</em> quer dizer “tais jogos” ou “jogos assim”, ou seja, jogos desse
          tipo. <em lang="la">Tales</em> é o plural de <em lang="la">talis</em>, “tal” ou “de tal natureza”.{' '}
          <em lang="la">Ludos</em> é o plural de <em lang="la">ludus</em> no caso acusativo, a forma usada para o
          objeto de um verbo. Uma frase como <em lang="la">tales ludos amo</em> significa “amo jogos assim”.
        </>
      ),
      sub: 'Significados que reforçam o nome',
      items: [
        {
          title: 'Ludus: escola e treino',
          text: (
            <>
              <em lang="la">Ludus</em> também quer dizer escola e treino. O <em lang="la">ludus litterarius</em> era a
              escola das primeiras letras; o <em lang="la">ludus gladiatorius</em>, o lugar onde os gladiadores treinavam.
            </>
          )
        },
        {
          title: 'Tali: os dados romanos',
          text: (
            <>
              <em lang="la">Tales</em> lembra <em lang="la">tali</em>, os ossinhos de astrágalo que os romanos usavam
              como dados. Jogar com eles era <em lang="la">talis ludere</em>. A semelhança não vem da gramática, mas
              liga o nome à tradição do jogo.
            </>
          )
        },
        {
          title: 'Tales: histórias',
          text: (
            <>
              Em inglês, <em lang="en">tales</em> são histórias. Para quem lê em inglês, o nome sugere “histórias
              jogáveis”, o que combina com o papel da narrativa no círculo mágico de Huizinga.
            </>
          )
        }
      ]
    },
    contact: {
      title: 'Idealização e contato',
      text: <>Projeto idealizado pelo <strong>Prof. Luiz Eduardo da Silva</strong>.</>
    },
    cite: {
      title: 'Como citar',
      copy: 'Copiar referência',
      copied: 'Copiado!',
      copiedSr: 'Referência copiada.'
    },
    history: {
      title: 'Histórico',
      items: [
        {
          title: 'Primeira versão',
          text:
            'Na versão inicial, pensamos na definição do jogo numa única tela. À esquerda estavam as opções de inclusão ' +
            'de cenas e desafios e à direita a ferramenta de desenho do roteiro do jogo. A cada cena criada, uma marca ' +
            'correspondente era incluída na tela de desenho. E para cada cena criada, o autor ainda podia definir os ' +
            'desafios. Esta versão foi desenvolvida pelos estudantes bolsistas do curso de Ciência da Computação: ' +
            'Henrique dos Santos Wisniewski, Filipe Parisoto Ribeiro, Denner Azevedo Rocha e Henrique Alves de Oliveira ' +
            'com a supervisão do Analista Luis Philipe Garroni Andrade e a coordenação do servidor Marcos de Abreu Nery e ' +
            'dos professores Luiz Eduardo da Silva e Gabriel Gerber Hornink.'
        },
        {
          title: 'Segunda versão',
          text:
            'Nesta versão, o autor do jogo registrava-se no ambiente para construir os seus jogos, que ficavam guardados ' +
            'em um servidor. Na tela de criação ou edição do jogo o usuário informava o título, uma descrição e a imagem ' +
            'de fundo do jogo. Na etapa seguinte, o autor incluía a dinâmica do jogo, ou seja, marcava locais na imagem ' +
            'de fundo e definia a sequência didática de conteúdos e atividades desse percurso.'
        },
        {
          title: 'Versão atual (React)',
          text:
            'Agora a ferramenta funciona inteiramente no navegador, sem cadastro. Os jogos ficam guardados no próprio ' +
            'navegador e podem ser salvos em arquivo para continuar a edição depois. O resultado final é um arquivo .zip ' +
            'com a imagem e a dinâmica do jogo: basta descompactá-lo e abrir o "index.html". O jogo ainda pode ser ' +
            'embutido no Moodle e em outros ambientes que aceitam objetos de aprendizagem no formato SCORM.'
        }
      ]
    },
    cta: {
      title: 'Pronto para criar o seu jogo?',
      text: 'É gratuito, sem cadastro e direto no navegador.'
    },
    support: 'Apoio',
    builtWith: 'Desenvolvido com',
    footer: {
      text: 'Um projeto da UNIFAL-MG idealizado pelo Prof. Luiz Eduardo da Silva · gratuito e de código aberto',
      contact: 'Contato',
      manual: 'Manual (livro)',
      cite: 'Como citar',
      source: 'Código-fonte',
      license: ({ url }) => <>O Tales Ludos e os jogos criados com ele estão licenciados sob a <a href={url} rel="license">CC BY-NC-SA 4.0</a>.</>
    }
  },

  // ---- lista de jogos --------------------------------------------------------
  list: {
    title: 'Meus jogos',
    newGame: 'Novo jogo',
    openProject: 'Abrir projeto',
    storedInfo: ({ ext }) => (
      <>
        Os jogos ficam guardados neste navegador. Use <Icon name="save" /> para salvar o projeto em um arquivo{' '}
        <code>{ext}</code> (cópia de segurança ou para continuar em outro computador) e{' '}
        <Icon name="file-earmark-zip" /> para exportar o jogo pronto para publicar.
      </>
    ),
    colTitle: 'Título',
    colUpdated: 'Alterado em',
    colOptions: 'Opções',
    loading: 'carregando...',
    empty: 'Nenhum jogo ainda. Crie um novo jogo ou abra um arquivo de projeto.',
    editData: 'Editar dados',
    editMap: 'Editar mapa e desafios',
    details: 'Detalhes',
    preview: 'Visualizar o jogo',
    saveFile: 'Salvar projeto em arquivo',
    export: 'Exportar jogo (.zip)',
    listError: 'Erro ao listar os jogos',
    opened: '"{title}" aberto',
    openError: 'Erro ao abrir projeto',
    copySuffix: '(cópia)',
    exporting: 'Gerando o pacote do jogo...',
    exportError: 'Erro ao exportar',
    previewError: 'Erro ao visualizar',
    saveFileError: 'Erro ao salvar arquivo',
    conflictTitle: 'Jogo já existe',
    openAsCopy: 'Abrir como cópia',
    replace: 'Substituir',
    conflictText: ({ title }) => (
      <>
        O jogo <b>{title}</b> já está neste navegador. Deseja substituí-lo pela versão do arquivo ou abrir o arquivo
        como uma cópia?
      </>
    )
  },

  listInstructions: {
    title: 'Listagem de jogos',
    intro: 'Essa é a tela que apresenta os jogos guardados neste navegador. As opções são:',
    items: {
      editData: ['Editar dados', 'Altera o título, a descrição, a área e a imagem de fundo do jogo.'],
      editMap: ['Editar mapa', 'Marca os locais na imagem e define as cenas e os desafios do percurso.'],
      details: ['Detalhes', 'Mostra os dados do jogo e permite excluí-lo deste navegador.'],
      preview: ['Visualizar', 'Abre o jogo em uma nova aba do navegador, para experimentá-lo como o aluno verá.'],
      save: ['Salvar projeto',
        <>Baixa um arquivo <code>.tlud</code> com todo o projeto. Use-o como cópia de segurança ou para
          continuar a edição em outro computador, com o botão <b>Abrir projeto</b>.</>],
      export: ['Exportar jogo',
        <>Baixa um <code>.zip</code> com o jogo pronto. Descompacte e abra o <code>index.html</code>,
          publique em um site ou envie ao Moodle como pacote SCORM. No Moodle, deixe a <b>Nota máxima</b> da
          atividade em <b>100</b>: o jogo envia a nota de 0 a 100.</>]
    }
  },

  // ---- dados do jogo ---------------------------------------------------------
  details: {
    imageAlt: 'Imagem do jogo',
    area: 'Área: {area}',
    author: 'Autor(es): {author}',
    deleteError: 'Erro ao excluir o jogo',
    deleteTitle: 'Excluir jogo',
    deleteText: ({ title }) => (
      <>
        Deseja realmente excluir o jogo <b>{title}</b>? Se você não salvou o projeto em arquivo, ele será perdido.
      </>
    )
  },

  form: {
    newTitle: 'Novo jogo',
    editTitle: 'Editar jogo',
    imageRequired: 'A escolha da IMAGEM é obrigatória',
    saveError: 'Erro ao gravar o jogo',
    titleLabel: 'Título:',
    titlePlaceholder: 'Digite o título',
    titleHelp: 'Digite um título para o jogo',
    authorLabel: 'Autor(es):',
    authorPlaceholder: 'Nome de quem criou o jogo',
    authorHelp: 'Opcional. Aparece no aviso de licença do jogo (CC BY-NC-SA 4.0), que dá crédito a quem o criou.',
    descriptionLabel: 'Descrição:',
    descriptionHelp: 'Digite uma apresentação do jogo',
    imageLabel: 'Imagem',
    imageHelp: 'Escolha imagem de fundo do jogo',
    imageCurrent: ' (atual: {name})',
    imageAlt: 'Imagem de fundo',
    areaLabel: 'Área:',
    areaChoose: 'Escolha a área',
    areaHelp: 'Escolha a área de conhecimento relacionada ao jogo',
    submit: 'Gravar e editar o mapa'
  },

  areas: {
    1: 'Ciências Exatas e da Terra',
    2: 'Ciências Biológicas',
    3: 'Engenharia/Tecnologia',
    4: 'Ciências da Saúde',
    5: 'Ciências Agrárias',
    6: 'Ciências Sociais',
    7: 'Ciências Humanas',
    8: 'Linguística',
    9: 'Letras e Artes'
  },

  // ---- editor do mapa ----------------------------------------------------------
  map: {
    noImage: 'O jogo não tem imagem de fundo. Escolha uma em Editar dados.',
    intro: (
      <>
        Com a imagem de fundo escolhida, defina a dinâmica do jogo. Clique em <strong>Instruções</strong> para uma
        explicação detalhada de cada opção do menu abaixo.
      </>
    ),
    modeAdd: 'Adicionar marca',
    modeEdit: 'Editar cena e desafio de uma marca',
    modeMove: 'Mover marca',
    showAll: 'Ver todos os desafios',
    hintAdd: 'Clique na imagem para adicionar marcas; arraste uma marca para movê-la.',
    hintEdit: 'Clique em uma marca para editar a cena e o desafio.',
    hintMove: 'Toque na marca e depois na nova posição.',
    legendAria: 'Legenda da trilha',
    legendReady: 'Local pronto',
    legendMissing: 'Sem desafio',
    legendSelected: 'Selecionado',
    legendNote: 'O jogador percorre a trilha na ordem dos números.',
    missing: 'Marcas com borda vermelha ainda não têm desafio: {list}.',
    start: 'Início',
    end: 'Fim',
    stepDone: 'Etapa {n} finalizada',
    noMarks: 'O jogo ainda não tem nenhuma marca no mapa',
    missingWarn: 'Marcas sem desafio: {list}',
    saved: 'Gravado com sucesso',
    saveError: 'Erro ao gravar',
    previewError: 'Erro ao visualizar',
    saveFileError: 'Erro ao salvar arquivo',
    exportError: 'Erro ao exportar',
    stepCard: 'Cena e desafio {n}',
    noChallenge: 'sem desafio',
    moveUp: 'Mover para cima',
    moveDown: 'Mover para baixo',
    save: 'Gravar',
    preview: 'Visualizar',
    saveFile: 'Salvar projeto em arquivo',
    export: 'Exportar jogo (.zip)',
    backToList: 'Voltar à lista',
    savedAt: 'Gravado às {time}',
    deleteTitle: 'Excluir marca',
    deleteText: 'Excluir a marca {n} junto com a cena e o desafio dela? As marcas seguintes serão renumeradas.'
  },

  step: {
    sceneTitle: 'Descrição da cena {n}',
    challengeTitle: 'Desafio {n}',
    typeAria: 'Tipo de desafio',
    chooseType: 'Escolha o tipo de pergunta',
    trueLabel: 'Marque se a afirmativa estiver correta',
    correctOption: 'Opção correta',
    optionPlaceholder: 'Escreva a opção aqui',
    removeOption: 'Remover opção',
    addOption: 'Adicionar opção',
    markCorrect: 'Marque a opção correta.',
    gapHelp: (
      <>
        Para criar um campo de preenchimento de lacuna, coloque a palavra entre cifrões ($).{' '}
        <strong>Por exemplo:</strong> O $céu$ é azul. O jogador deverá preencher o campo com a palavra “céu”.
      </>
    ),
    item: 'Item',
    associated: 'Item associado',
    removeAssociation: 'Remover associação',
    addAssociation: 'Adicionar associação',
    answer: 'Resposta',
    answerPlaceholder: 'Escreva a resposta aqui',
    feedbackLabel: 'Feedback para resposta errada',
    optional: '(opcional)',
    feedbackPlaceholder: 'Escreva uma orientação para o jogador que errar',
    feedbackHelp: 'Se preenchido, aparece ao jogador quando ele erra, antes de rever a cena.',
    fixBefore: 'Corrija antes de finalizar: {list}.',
    finish: 'Finalizar edição',
    deleteMark: 'Excluir marca'
  },

  challengeTypes: {
    1: 'Verdadeiro ou falso',
    2: 'Múltipla escolha',
    3: 'Preenchimento de lacuna',
    4: 'Associação',
    5: 'Resposta curta'
  },

  validation: {
    sceneEmpty: 'a cena não pode estar vazia',
    challengeEmpty: 'o desafio não pode estar vazio',
    typeMissing: 'o tipo de desafio não foi selecionado',
    twoOptions: 'é necessário ao menos duas opções',
    optionsFilled: 'todas as opções devem ser preenchidas',
    correctMissing: 'a opção correta não foi selecionada',
    gapMissing: 'coloque ao menos uma palavra entre cifrões ($) para indicar a lacuna',
    oneAssociation: 'é necessário ao menos uma associação',
    associationsFilled: 'todas as associações devem ser preenchidas',
    answerEmpty: 'a resposta não pode estar vazia'
  },

  // licença dos jogos exportados (LICENSE.txt, imsmanifest.xml)
  license: {
    withAuthor: '“{title}”, de {author}, está licenciado sob a licença {license}.',
    withoutAuthor: '“{title}” está licenciado sob a licença {license}.',
    engineNotice: 'Motor do jogo: Tales Ludos (https://talesludos.bcc.unifal-mg.edu.br/), também sob a licença CC BY-NC-SA 4.0.',
    fontNotice: 'A fonte Inter (pasta font/) é distribuída sob a SIL Open Font License 1.1 (font/OFL.txt).'
  },

  files: {
    invalidProject: 'O arquivo não é um projeto TalesLudos válido.',
    noProjectJson: 'O arquivo não contém project.json.',
    notProject: 'O arquivo não é um projeto TalesLudos.',
    newerVersion: 'Este projeto foi criado por uma versão mais nova do TalesLudos.',
    noImage: 'O projeto não tem imagem de fundo.',
    runtimeFile: 'Não foi possível ler o arquivo do motor do jogo: {path}'
  },

  media: {
    drag: 'Arraste para mudar o tamanho',
    left: 'Alinhar à esquerda',
    center: 'Centralizar',
    right: 'Alinhar à direita',
    smaller: 'Diminuir',
    bigger: 'Aumentar',
    full: 'Largura total',
    remove: 'Apagar'
  },

  // ---- instruções do editor do mapa ------------------------------------------
  mapInstructions: {
    title: 'Como criar o jogo',
    body: ({ touch }) => (
      <>
        <h4>Menu</h4>
        <ul className="list-unstyled">
          <li><Icon name="plus-circle" /> <b>Adicionar marca:</b> clique na imagem para incluir uma nova marca.</li>
          <li><Icon name="puzzle" /> <b>Editar marca:</b> clique em uma marca para editar a cena e o desafio correspondente.</li>
          <li><Icon name="list-ol" /> <b>Ver todos os desafios:</b> mostra todos os desafios e permite reordená-los.</li>
          {touch && (
            <li><Icon name="arrows-move" /> <b>Mover marca:</b> toque na marca e depois na nova posição.</li>
          )}
        </ul>

        <h4>Adicionar marca</h4>
        <p>
          Clique no botão <Icon name="plus-circle" /> e depois clique na imagem onde deseja adicionar a marca.
          As marcas são ligadas na ordem em que forem criadas.
        </p>
        <img src={gif('create-mark.gif')} alt="Adicionar marca" className="img-fluid d-block mx-auto my-2" />

        <h4>Editar marca</h4>
        <p>
          Clique no botão <Icon name="puzzle" /> e depois clique na marca que deseja editar. A marca selecionada fica roxa.
        </p>
        <img src={gif('edit-mark.gif')} alt="Editar marca" className="img-fluid d-block mx-auto my-2" />
        <p>
          O primeiro editor é para a <b>cena</b>, com o conteúdo relacionado ao desafio. Em seguida escolha o tipo de
          desafio. Há 5 tipos:
        </p>
        <p><b>Verdadeiro ou falso:</b> escreva a afirmativa e marque a caixa abaixo dela se ela for verdadeira.</p>
        <p>
          <b>Múltipla escolha:</b> escreva a pergunta, adicione as opções com <Icon name="plus-circle-fill" /> e remova
          com <Icon name="trash" />. Marque a opção correta.
        </p>
        <p>
          <b>Preenchimento de lacuna:</b> escreva o texto e coloque entre cifrões as palavras que o jogador deve
          preencher. Por exemplo: “O Brasil é um país $tropical$ e sua capital é $Brasília$.”
        </p>
        <p>
          <b>Associação:</b> escreva a pergunta e adicione os pares: no primeiro campo o item, no segundo o item
          associado.
        </p>
        <p><b>Resposta curta:</b> escreva a pergunta e a resposta correta no campo “Resposta”.</p>
        <p>
          Depois clique em <b>Finalizar edição</b>. Para apagar a marca, clique em <b>Excluir marca</b>.
        </p>

        <h4>Ver todos os desafios</h4>
        <p>
          Mostra a lista de cenas e desafios na ordem do percurso. Use <Icon name="chevron-up" /> e{' '}
          <Icon name="chevron-down" /> para trocar a ordem; clique em um item para editá-lo.
        </p>

        <h4>Mover marca</h4>
        {touch ? (
          <>
            <p>Clique no botão <Icon name="arrows-move" />, toque na marca e depois na nova posição.</p>
            <img src={gif('move-mark-mobile.gif')} alt="Mover marca" className="img-fluid d-block mx-auto my-2" />
          </>
        ) : (
          <>
            <p>Clique na marca e arraste-a para a nova posição.</p>
            <img src={gif('move-mark.gif')} alt="Mover marca" className="img-fluid d-block mx-auto my-2" />
          </>
        )}
      </>
    )
  }
}
