import { useState } from 'react'
import { Accordion, Button, Container, Row, Col, Ratio } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const BASE = import.meta.env.BASE_URL
const img = name => `${BASE}images/${name}`
const marca = name => `${BASE}images/marca/${name}`

const STEPS = [
  { icon: 'icone-dados-roxo.webp', title: 'Escolha o cenário', text: 'Defina o título, a apresentação e uma imagem de fundo: um mapa, uma planta, uma paisagem.' },
  { icon: 'icone-mapa-roxo.webp', title: 'Marque os locais', text: 'Clique na imagem para traçar o percurso do jogo, local por local.' },
  { icon: 'icone-dialogo-roxo.webp', title: 'Crie cenas e desafios', text: 'Em cada local, apresente um conteúdo e proponha um desafio ao jogador.' },
  { icon: 'icone-computador-roxo.webp', title: 'Exporte e compartilhe', text: 'Baixe o jogo pronto e publique em qualquer site ou no Moodle (SCORM).' }
]

const FEATURES = [
  { icon: 'bi-person-check', title: 'Sem cadastro', text: 'Abra e comece a criar. Não há login, senha ou conta.' },
  { icon: 'bi-hdd', title: 'Salvo no seu computador', text: 'Os jogos ficam no navegador e podem ser salvos em arquivo .tlud.' },
  { icon: 'bi-mortarboard', title: 'Nota no Moodle', text: 'O jogo exportado é um pacote SCORM 1.2 que envia a nota do aluno ao AVA.' },
  { icon: 'bi-phone', title: 'Roda em qualquer lugar', text: 'HTML5 e JavaScript: computadores, tablets e smartphones.' },
  { icon: 'bi-signpost-split', title: 'Trilha com vidas', text: 'Os locais viram uma trilha: acerte o desafio para avançar, sem perder todas as vidas.' },
  { icon: 'bi-github', title: 'Gratuito e aberto', text: 'Desenvolvido na UNIFAL-MG, com o código disponível no GitHub.' }
]

// Valores do projeto, conforme o manual da marca.
const VALUES = [
  { title: 'Colaboração', text: 'Nascido em um espaço universitário, o projeto é colaborativo dentro e fora dele.' },
  { title: 'Acolhedor', text: 'Quer se aproximar das pessoas, com uma identidade visual convidativa.' },
  { title: 'Disseminação', text: 'Cria, registra e valoriza materiais, e sobretudo dissemina conhecimento.' },
  { title: 'Acessível', text: 'É gratuito: mais colaboração e mais conhecimento compartilhado.' }
]

const HISTORY = [
  {
    img: img('tela1.png'),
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
    img: img('sequencia.png'),
    title: 'Segunda versão',
    text:
      'Nesta versão, o autor do jogo registrava-se no ambiente para construir os seus jogos, que ficavam guardados ' +
      'em um servidor. Na tela de criação ou edição do jogo o usuário informava o título, uma descrição e a imagem ' +
      'de fundo do jogo. Na etapa seguinte, o autor incluía a dinâmica do jogo, ou seja, marcava locais na imagem ' +
      'de fundo e definia a sequência didática de conteúdos e atividades desse percurso.'
  },
  {
    img: img('jogo.png'),
    title: 'Versão atual (React)',
    text:
      'Agora a ferramenta funciona inteiramente no navegador, sem cadastro. Os jogos ficam guardados no próprio ' +
      'navegador e podem ser salvos em arquivo para continuar a edição depois. O resultado final é um arquivo .zip ' +
      'com a imagem e a dinâmica do jogo: basta descompactá-lo e abrir o "index.html". O jogo ainda pode ser ' +
      'embutido no Moodle e em outros ambientes que aceitam objetos de aprendizagem no formato SCORM.'
  }
]

// Personagens do motor do jogo (public/game/media/personagens/<id>/): cada sprite é uma tira de
// 8 quadros de 240 × 181 px. Mesma lista de PERSONAGENS em public/game/js/jogo.js.
const PERSONAGENS = [
  { id: 'caca', nome: 'Cacá' },
  { id: 'bibi', nome: 'Bibi' },
  { id: 'joao', nome: 'João' },
  { id: 'leo', nome: 'Léo' }
]

const POSES = [
  { sprite: 'idle', dur: '1.6s', label: 'Espera' },
  { sprite: 'walk', dur: '0.9s', label: 'Caminha' },
  { sprite: 'alegre', dur: '1.1s', label: 'Comemora' },
  { sprite: 'triste', dur: '1.6s', label: 'Fica triste' }
]

// Os quatro personagens lado a lado; os botões trocam a pose de todos ao mesmo tempo.
function Characters() {
  const [pose, setPose] = useState(POSES[0])
  return (
    <>
      <div className="landing-poses" role="group" aria-label="Pose dos personagens">
        {POSES.map(p => (
          <button
            key={p.sprite}
            type="button"
            className="landing-pose"
            aria-pressed={p === pose}
            onClick={() => setPose(p)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <ul className="landing-personagens">
        {PERSONAGENS.map(c => (
          <li key={c.id}>
            <span
              key={pose.sprite}
              className="landing-personagem-sprite"
              aria-hidden="true"
              style={{
                backgroundImage: `url(${BASE}game/media/personagens/${c.id}/${pose.sprite}.png?v=${__VERSAO_MOTOR__})`,
                '--dur': pose.dur
              }}
            />
            <span className="landing-personagem-nome">{c.nome}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

// Significado do nome: a tradução do latim e três sentidos que o reforçam.
const NAME_MEANINGS = [
  {
    icon: 'bi-mortarboard',
    title: 'Ludus: escola e treino',
    text: (
      <>
        <em>Ludus</em> também quer dizer escola e treino. O <em>ludus litterarius</em> era a escola das primeiras
        letras; o <em>ludus gladiatorius</em>, o lugar onde os gladiadores treinavam.
      </>
    )
  },
  {
    icon: 'bi-dice-5',
    title: 'Tali: os dados romanos',
    text: (
      <>
        <em>Tales</em> lembra <em>tali</em>, os ossinhos de astrágalo que os romanos usavam como dados. Jogar com
        eles era <em>talis ludere</em>. A semelhança não vem da gramática, mas liga o nome à tradição do jogo.
      </>
    )
  },
  {
    icon: 'bi-book-half',
    title: 'Tales: histórias',
    text: (
      <>
        Em inglês, <em>tales</em> são histórias. Para quem lê em inglês, o nome sugere “histórias jogáveis”, o que
        combina com o papel da narrativa no círculo mágico de Huizinga.
      </>
    )
  }
]

function NameMeaning() {
  return (
    <div id="o-nome" className="landing-name mx-auto mb-5">
      <div className="landing-name-head">
        <span className="landing-eyebrow">O nome</span>
        <h3 className="landing-name-title">
          <em lang="la">Tales ludos</em>: “jogos assim”
        </h3>
        <p className="mb-2">
          Em latim, <em lang="la">tales ludos</em> quer dizer “tais jogos” ou “jogos assim”, ou seja, jogos desse
          tipo. <em lang="la">Tales</em> é o plural de <em lang="la">talis</em>, “tal” ou “de tal natureza”.{' '}
          <em lang="la">Ludos</em> é o plural de <em lang="la">ludus</em> no caso acusativo, a forma usada para o
          objeto de um verbo. Uma frase como <em lang="la">tales ludos amo</em> significa “amo jogos assim”.
        </p>
      </div>
      <h4 className="landing-name-sub">Significados que reforçam o nome</h4>
      <Row xs={1} md={3} className="g-3">
        {NAME_MEANINGS.map(m => (
          <Col key={m.title}>
            <div className="landing-name-item">
              <span className="landing-feature-icon"><i className={`bi ${m.icon}`} /></span>
              <h5>{m.title}</h5>
              <p className="mb-0">{m.text}</p>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  )
}

const MANUAL_URL = 'https://www.pimentacultural.com/livro/manual-tales-ludos/'
const CONTACT_EMAIL = 'talesludos@gmail.com'
const CITATION_DOI = 'https://doi.org/10.31560/pimentacultural/978-85-7221-391-2'
const CITATION_AUTHORS = 'SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães.'
const CITATION_TITLE = 'Manual do Tales Ludos'
const CITATION_REST = ': uma ferramenta online para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025.'
const CITATION_TEXT = `${CITATION_AUTHORS} ${CITATION_TITLE}${CITATION_REST} DOI: ${CITATION_DOI}`

// Referência (ABNT) para citar o Tales Ludos, com botão para copiar.
function HowToCite() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(CITATION_TEXT)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div id="como-citar" className="landing-contact landing-cite mx-auto mb-5">
      <span className="landing-book-icon" aria-hidden="true"><i className="bi bi-quote" /></span>
      <div>
        <h3 className="h5 mb-2">Como citar</h3>
        <p className="mb-2">
          {CITATION_AUTHORS} <strong>{CITATION_TITLE}</strong>{CITATION_REST} DOI:{' '}
          <a href={CITATION_DOI} target="_blank" rel="noopener">{CITATION_DOI}</a>
        </p>
        <Button size="sm" variant="outline-primary" onClick={copy}>
          <i className={`bi ${copied ? 'bi-check-lg' : 'bi-clipboard'} me-2`} />
          {copied ? 'Copiado!' : 'Copiar referência'}
        </Button>
        <span className="visually-hidden" aria-live="polite">{copied ? 'Referência copiada.' : ''}</span>
      </div>
    </div>
  )
}

const TECH = [
  { href: 'https://react.dev', src: img('react.svg'), label: 'React' },
  { href: 'https://p5js.org', src: img('p5js.png'), label: 'p5.js' }
]

export default function Home() {
  return (
    <div className="landing">
      {/* Barra superior */}
      <nav className="landing-nav">
        <Container className="d-flex align-items-center justify-content-between">
          <Link to="/" aria-label="Tales Ludos, página inicial">
            <img src={marca('logo.svg')} alt="Tales Ludos" className="landing-nav-logo" />
          </Link>
          <div className="d-flex gap-4 align-items-center">
            <a href="#como-funciona" className="landing-nav-link d-none d-md-inline">Como funciona</a>
            <a href="#sem-cadastro" className="landing-nav-link d-none d-md-inline">Sem cadastro</a>
            <a href="#manual" className="landing-nav-link d-none d-lg-inline">Manual</a>
            <a href="#sobre" className="landing-nav-link d-none d-lg-inline">Sobre</a>
            <a href="#o-nome" className="landing-nav-link d-none d-xl-inline">O nome</a>
            <a href="#como-citar" className="landing-nav-link d-none d-lg-inline">Como citar</a>
            <Button as={Link} to="/jogos" size="sm" variant="primary">TalesLudos online</Button>
          </div>
        </Container>
      </nav>

      {/* Destaque */}
      <header className="landing-hero">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6} className="landing-hero-text">
              <span className="landing-badge"><i className="bi bi-stars" />Nova versão, 100% no navegador</span>
              <h1 className="landing-title">Crie jogos educacionais <em>a partir de um mapa</em></h1>
              <p className="landing-lead">
                Escolha uma imagem, marque os locais do percurso e, em cada um, apresente um conteúdo e um desafio.
                Sem instalar nada e sem criar conta.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Button as={Link} to="/jogos" size="lg" className="btn-laranja">
                  <i className="bi bi-play-circle-fill me-2" />TalesLudos online
                </Button>
                <Button variant="outline-light" size="lg" href={`${BASE}game/index.html?v=${__VERSAO_MOTOR__}`} target="_blank" rel="noopener">
                  <i className="bi bi-controller me-2" />Exemplo de jogo
                </Button>
              </div>
            </Col>
            <Col lg={6}>
              <img src={marca('composicao-roxo.webp')} alt="" className="landing-hero-art" />
            </Col>
          </Row>
        </Container>
      </header>

      {/* Sem cadastro */}
      <section id="sem-cadastro" className="landing-section landing-section-cinza">
        <Container className="landing-narrow">
          <div className="landing-notice">
            <img src={marca('icone-computador-laranja.webp')} alt="" />
            <div>
              <h2 className="h3">Não é preciso criar conta</h2>
              <p className="mb-2">
                Nesta nova versão, o Tales Ludos funciona inteiramente no seu navegador, como o eXeLearning online.
                <strong> Os jogos são salvos localmente</strong>, no próprio navegador do seu computador: nada é enviado
                a um servidor, e por isso não há cadastro, login ou senha.
              </p>
              <p className="mb-0 text-body-secondary small">
                <i className="bi bi-info-circle me-1" />
                Se os dados do navegador forem limpos, os jogos guardados nele são apagados. Use <em>Salvar projeto em
                arquivo</em> para baixar um <code>.tlud</code> como cópia de segurança ou para continuar em outro
                computador.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="landing-section">
        <Container>
          <span className="landing-eyebrow">Passo a passo</span>
          <h2 className="landing-section-title">Como funciona</h2>
          <p className="landing-section-lead">Quatro etapas separam uma imagem de um jogo pronto para a sala de aula.</p>
          <Row xs={1} sm={2} lg={4} className="g-4">
            {STEPS.map((s, i) => (
              <Col key={s.title}>
                <div className="landing-step">
                  <span className="landing-step-num" aria-hidden="true">{i + 1}</span>
                  <img src={marca(s.icon)} alt="" />
                  <h3>{s.title}</h3>
                  <p className="mb-0">{s.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Personagens */}
      <section id="personagens" className="landing-section landing-section-personagens">
        <Container className="landing-narrow">
          <span className="landing-eyebrow">Personagens</span>
          <h2 className="landing-section-title">Conheça a Cacá, a Bibi, o João e o Léo</h2>
          <p className="landing-personagens-texto">
            Antes de começar a trilha, o jogador escolhe quem vai acompanhá-lo. O personagem escolhido percorre
            o mapa local por local, comemora cada acerto e fica triste quando a resposta não está certa.
          </p>
          <Characters />
        </Container>
      </section>

      {/* Vídeo */}
      <section className="landing-section landing-section-cinza">
        <Container className="landing-narrow">
          <span className="landing-eyebrow">Tutorial</span>
          <h2 className="landing-section-title">Veja como criar um jogo</h2>
          <p className="landing-section-lead">
            A construção do jogo “Noite estrelada de Van Gogh”: marcar os locais na pintura, criar cenas e
            desafios, jogar a trilha e exportar.
          </p>
          <Ratio aspectRatio="16x9" className="landing-video">
            <video
              controls
              preload="none"
              poster={`${BASE}video/como-criar-um-jogo.jpg`}
              aria-label="Tutorial: como criar um jogo no Tales Ludos"
            >
              <source src={`${BASE}video/como-criar-um-jogo.mp4`} type="video/mp4" />
              Seu navegador não reproduz vídeos.{' '}
              <a href={`${BASE}video/como-criar-um-jogo.mp4`}>Baixe o vídeo</a>.
            </video>
          </Ratio>

          <div id="manual" className="landing-notice landing-book mt-5">
            <span className="landing-book-icon" aria-hidden="true"><i className="bi bi-book" /></span>
            <div>
              <h2 className="h3">Manual Tales Ludos</h2>
              <p className="mb-3">
                Quer ir além do vídeo? O livro <em>Manual Tales Ludos</em>, publicado pela Pimenta Cultural, apresenta a
                ferramenta e orienta a criação de jogos educacionais passo a passo.
              </p>
              <Button href={MANUAL_URL} target="_blank" rel="noopener" variant="primary">
                <i className="bi bi-box-arrow-up-right me-2" />Acessar o livro
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Recursos */}
      <section className="landing-section">
        <Container>
          <span className="landing-eyebrow">Recursos</span>
          <h2 className="landing-section-title">Por que usar</h2>
          <p className="landing-section-lead">Feito para professores: simples de aprender e livre para usar.</p>
          <Row xs={1} md={2} lg={3} className="g-4">
            {FEATURES.map(f => (
              <Col key={f.title}>
                <div className="landing-feature">
                  <span className="landing-feature-icon"><i className={`bi ${f.icon}`} /></span>
                  <div>
                    <h3>{f.title}</h3>
                    <p className="mb-0">{f.text}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Sobre */}
      <section id="sobre" className="landing-section landing-section-cinza">
        <Container>
          <span className="landing-eyebrow">Sobre</span>
          <h2 className="landing-section-title">Um projeto da UNIFAL-MG</h2>
          <p className="landing-about">
            O Tales Ludos é uma ferramenta online de fácil aprendizado para construir jogos baseados em cenários,
            locais, personagens, animações e interações. Ele faz parte de um grupo de projetos da UNIFAL-MG que difunde
            metodologias ativas na construção e no compartilhamento de materiais para todas as modalidades e níveis
            de ensino.
          </p>
          <NameMeaning />
          <Row xs={1} sm={2} lg={4} className="g-4 mb-5">
            {VALUES.map(v => (
              <Col key={v.title}>
                <div className="landing-value">
                  <h3>{v.title}</h3>
                  <p className="mb-0">{v.text}</p>
                </div>
              </Col>
            ))}
          </Row>

          <div className="landing-contact mx-auto mb-5">
            <span className="landing-book-icon" aria-hidden="true"><i className="bi bi-person-circle" /></span>
            <div>
              <h3 className="h5 mb-1">Idealização e contato</h3>
              <p className="mb-1">
                Projeto idealizado pelo <strong>Prof. Luiz Eduardo da Silva</strong>.
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <i className="bi bi-envelope me-2" />{CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <HowToCite />

          <div className="landing-narrow mx-auto">
            <h3 className="h5 text-center mb-3" style={{ color: 'var(--tl-roxo)' }}>Histórico</h3>
            <Accordion defaultActiveKey="2">
              {HISTORY.map((h, i) => (
                <Accordion.Item eventKey={String(i)} key={h.title}>
                  <Accordion.Header>{h.title}</Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3 align-items-center">
                      <Col md={5}><img src={h.img} alt={h.title} className="img-fluid rounded" /></Col>
                      <Col md={7}><p className="mb-0">{h.text}</p></Col>
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </Container>
      </section>

      {/* Chamada final */}
      <section className="landing-cta" style={{ backgroundImage: `url(${marca('composicao-laranja.webp')})` }}>
        <Container>
          <div className="landing-cta-box">
            <h2 className="mb-2">Pronto para criar o seu jogo?</h2>
            <p className="mb-4 opacity-75">É gratuito, sem cadastro e direto no navegador.</p>
            <Button as={Link} to="/jogos" size="lg" className="btn-laranja">
              <i className="bi bi-play-circle-fill me-2" />TalesLudos online
            </Button>
          </div>
        </Container>
      </section>

      {/* Apoio e tecnologias */}
      <section className="landing-section">
        <Container>
          <Row className="g-4 gy-5 text-center">
            <Col md={6}>
              <h2 className="landing-small-title">Apoio</h2>
              <div className="landing-logos">
                <a href="https://www.gov.br/capes" target="_blank" rel="noopener"><img src={img('capes.jpg')} alt="CAPES" /></a>
                <a href="https://www.unifal-mg.edu.br" target="_blank" rel="noopener"><img src={img('unifal.png')} alt="UNIFAL-MG" /></a>
              </div>
            </Col>
            <Col md={6}>
              <h2 className="landing-small-title">Desenvolvido com</h2>
              <div className="landing-logos">
                {TECH.map(t => (
                  <a key={t.label} href={t.href} target="_blank" rel="noopener" className="landing-tech">
                    <img src={t.src} alt="" />
                    <span>{t.label}</span>
                  </a>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="landing-footer">
        <Container className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <img src={marca('logo-negativo.svg')} alt="Tales Ludos" />
          <span>Um projeto da UNIFAL-MG idealizado pelo Prof. Luiz Eduardo da Silva · gratuito e de código aberto</span>
          <div className="d-flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <i className="bi bi-envelope me-1" />Contato
            </a>
            <a href={MANUAL_URL} target="_blank" rel="noopener">
              <i className="bi bi-book me-1" />Manual (livro)
            </a>
            <a href="#como-citar">
              <i className="bi bi-quote me-1" />Como citar
            </a>
            <a href="https://github.com/luizedsilva/talesludos-react" target="_blank" rel="noopener">
              <i className="bi bi-github me-1" />Código-fonte
            </a>
          </div>
        </Container>
      </footer>
    </div>
  )
}
