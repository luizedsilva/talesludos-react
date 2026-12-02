import { useState } from 'react'
import { Accordion, Button, Container, Row, Col, Ratio } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher'

const BASE = import.meta.env.BASE_URL
const img = name => `${BASE}images/${name}`
const marca = name => `${BASE}images/marca/${name}`

// Os textos ficam em src/i18n (home.how.steps, home.features.items, home.about.values, home.history.items).
const STEP_ICONS = ['icone-dados-roxo.webp', 'icone-mapa-roxo.webp', 'icone-dialogo-roxo.webp', 'icone-computador-roxo.webp']

const FEATURE_ICONS = ['bi-person-check', 'bi-hdd', 'bi-mortarboard', 'bi-phone', 'bi-signpost-split', 'bi-github']

const HISTORY_IMAGES = [img('tela1.png'), img('sequencia.png'), img('jogo.png')]

// Personagens do motor do jogo (public/game/media/personagens/<id>/): cada sprite é uma tira de
// 8 quadros de 240 × 181 px. Mesma lista de PERSONAGENS em public/game/js/jogo.js.
const PERSONAGENS = [
  { id: 'caca', nome: 'Cacá' },
  { id: 'bibi', nome: 'Bibi' },
  { id: 'joao', nome: 'João' },
  { id: 'leo', nome: 'Léo' }
]

const POSES = [
  { sprite: 'idle', dur: '1.6s' },
  { sprite: 'walk', dur: '0.9s' },
  { sprite: 'alegre', dur: '1.1s' },
  { sprite: 'triste', dur: '1.6s' }
]

// Os quatro personagens lado a lado; os botões trocam a pose de todos ao mesmo tempo.
function Characters() {
  const { t } = useI18n()
  const [pose, setPose] = useState(POSES[0])
  return (
    <>
      <div className="landing-poses" role="group" aria-label={t('home.characters.posesLabel')}>
        {POSES.map(p => (
          <button
            key={p.sprite}
            type="button"
            className="landing-pose"
            aria-pressed={p === pose}
            onClick={() => setPose(p)}
          >
            {t(`home.characters.poses.${p.sprite}`)}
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

// Significado do nome: a tradução do latim e três sentidos que o reforçam (textos em home.name).
const NAME_ICONS = ['bi-mortarboard', 'bi-dice-5', 'bi-book-half']

function NameMeaning() {
  const { t } = useI18n()
  return (
    <div id="o-nome" className="landing-name mx-auto mb-5">
      <div className="landing-name-head">
        <span className="landing-eyebrow">{t('home.name.eyebrow')}</span>
        <h3 className="landing-name-title">{t('home.name.title')}</h3>
        <p className="mb-2">{t('home.name.text')}</p>
      </div>
      <h4 className="landing-name-sub">{t('home.name.sub')}</h4>
      <Row xs={1} md={3} className="g-3">
        {t('home.name.items').map((m, i) => (
          <Col key={NAME_ICONS[i]}>
            <div className="landing-name-item">
              <span className="landing-feature-icon"><i className={`bi ${NAME_ICONS[i]}`} /></span>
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
// Licença do Tales Ludos e dos jogos criados com ele.
const LICENSE_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'
const CITATION_DOI = 'https://doi.org/10.31560/pimentacultural/978-85-7221-391-2'
const CITATION_AUTHORS = 'SILVA, Luiz Eduardo da; LIMA, Daniel da Costa; LAGE, Renan Magalhães.'
const CITATION_TITLE = 'Manual do Tales Ludos'
const CITATION_REST = ': uma ferramenta online para criação de jogos educacionais. São Paulo: Pimenta Cultural, 2025.'
const CITATION_TEXT = `${CITATION_AUTHORS} ${CITATION_TITLE}${CITATION_REST} DOI: ${CITATION_DOI}`

// Referência (ABNT) para citar o Tales Ludos, com botão para copiar.
function HowToCite() {
  const { t } = useI18n()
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
        <h3 className="h5 mb-2">{t('home.cite.title')}</h3>
        <p className="mb-2">
          {CITATION_AUTHORS} <strong>{CITATION_TITLE}</strong>{CITATION_REST} DOI:{' '}
          <a href={CITATION_DOI} target="_blank" rel="noopener">{CITATION_DOI}</a>
        </p>
        <Button size="sm" variant="outline-primary" onClick={copy}>
          <i className={`bi ${copied ? 'bi-check-lg' : 'bi-clipboard'} me-2`} />
          {copied ? t('home.cite.copied') : t('home.cite.copy')}
        </Button>
        <span className="visually-hidden" aria-live="polite">{copied ? t('home.cite.copiedSr') : ''}</span>
      </div>
    </div>
  )
}

const TECH = [
  { href: 'https://react.dev', src: img('react.svg'), label: 'React' },
  { href: 'https://p5js.org', src: img('p5js.png'), label: 'p5.js' }
]

export default function Home() {
  const { t, lang } = useI18n()
  return (
    <div className="landing">
      {/* Barra superior */}
      <nav className="landing-nav">
        <Container className="d-flex align-items-center justify-content-between">
          <Link to="/" aria-label={t('home.nav.homeAria')}>
            <img src={marca('logo.svg')} alt="Tales Ludos" className="landing-nav-logo" />
          </Link>
          <div className="d-flex gap-4 align-items-center">
            <a href="#como-funciona" className="landing-nav-link d-none d-md-inline">{t('home.nav.howItWorks')}</a>
            <a href="#sem-cadastro" className="landing-nav-link d-none d-md-inline">{t('home.nav.noSignup')}</a>
            <a href="#manual" className="landing-nav-link d-none d-lg-inline">{t('home.nav.manual')}</a>
            <a href="#sobre" className="landing-nav-link d-none d-lg-inline">{t('home.nav.about')}</a>
            <a href="#o-nome" className="landing-nav-link d-none d-xl-inline">{t('home.nav.name')}</a>
            <a href="#como-citar" className="landing-nav-link d-none d-lg-inline">{t('home.nav.cite')}</a>
            <Button as={Link} to="/jogos" size="sm" variant="primary">{t('home.nav.online')}</Button>
            <LanguageSwitcher />
          </div>
        </Container>
      </nav>

      {/* Destaque */}
      <header className="landing-hero">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6} className="landing-hero-text">
              <span className="landing-badge"><i className="bi bi-stars" />{t('home.hero.badge')}</span>
              <h1 className="landing-title">{t('home.hero.title')}</h1>
              <p className="landing-lead">{t('home.hero.lead')}</p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Button as={Link} to="/jogos" size="lg" className="btn-laranja">
                  <i className="bi bi-play-circle-fill me-2" />{t('home.nav.online')}
                </Button>
                <Button variant="outline-light" size="lg" href={`${BASE}game/index.html?v=${__VERSAO_MOTOR__}&lang=${lang}`} target="_blank" rel="noopener">
                  <i className="bi bi-controller me-2" />{t('home.hero.example')}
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
              <h2 className="h3">{t('home.noSignup.title')}</h2>
              <p className="mb-2">{t('home.noSignup.text')}</p>
              <p className="mb-0 text-body-secondary small">
                <i className="bi bi-info-circle me-1" />
                {t('home.noSignup.note')}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="landing-section">
        <Container>
          <span className="landing-eyebrow">{t('home.how.eyebrow')}</span>
          <h2 className="landing-section-title">{t('home.how.title')}</h2>
          <p className="landing-section-lead">{t('home.how.lead')}</p>
          <Row xs={1} sm={2} lg={4} className="g-4">
            {t('home.how.steps').map((s, i) => (
              <Col key={STEP_ICONS[i]}>
                <div className="landing-step">
                  <span className="landing-step-num" aria-hidden="true">{i + 1}</span>
                  <img src={marca(STEP_ICONS[i])} alt="" />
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
          <span className="landing-eyebrow">{t('home.characters.eyebrow')}</span>
          <h2 className="landing-section-title">{t('home.characters.title')}</h2>
          <p className="landing-personagens-texto">{t('home.characters.text')}</p>
          <Characters />
        </Container>
      </section>

      {/* Vídeo */}
      <section className="landing-section landing-section-cinza">
        <Container className="landing-narrow">
          <span className="landing-eyebrow">{t('home.video.eyebrow')}</span>
          <h2 className="landing-section-title">{t('home.video.title')}</h2>
          <p className="landing-section-lead">
            {t('home.video.lead')}
            {t('home.video.languageNote') && <em className="d-block mt-1">{t('home.video.languageNote')}</em>}
          </p>
          <Ratio aspectRatio="16x9" className="landing-video">
            <video
              key={t('home.video.file')} // recria o player ao trocar de língua (o <source> sozinho não recarrega)
              controls
              preload="none"
              poster={`${BASE}video/${t('home.video.file')}.jpg`}
              aria-label={t('home.video.aria')}
            >
              <source src={`${BASE}video/${t('home.video.file')}.mp4`} type="video/mp4" />
              {t('home.video.fallback')}{' '}
              <a href={`${BASE}video/${t('home.video.file')}.mp4`}>{t('home.video.download')}</a>.
            </video>
          </Ratio>

          <div id="manual" className="landing-notice landing-book mt-5">
            <span className="landing-book-icon" aria-hidden="true"><i className="bi bi-book" /></span>
            <div>
              <h2 className="h3">{t('home.manual.title')}</h2>
              <p className="mb-3">{t('home.manual.text')}</p>
              <Button href={MANUAL_URL} target="_blank" rel="noopener" variant="primary">
                <i className="bi bi-box-arrow-up-right me-2" />{t('home.manual.button')}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Recursos */}
      <section className="landing-section">
        <Container>
          <span className="landing-eyebrow">{t('home.features.eyebrow')}</span>
          <h2 className="landing-section-title">{t('home.features.title')}</h2>
          <p className="landing-section-lead">{t('home.features.lead')}</p>
          <Row xs={1} md={2} lg={3} className="g-4">
            {t('home.features.items').map((f, i) => (
              <Col key={FEATURE_ICONS[i]}>
                <div className="landing-feature">
                  <span className="landing-feature-icon"><i className={`bi ${FEATURE_ICONS[i]}`} /></span>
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
          <span className="landing-eyebrow">{t('home.about.eyebrow')}</span>
          <h2 className="landing-section-title">{t('home.about.title')}</h2>
          <p className="landing-about">{t('home.about.text')}</p>
          <NameMeaning />
          <Row xs={1} sm={2} lg={4} className="g-4 mb-5">
            {t('home.about.values').map((v, i) => (
              <Col key={i}>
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
              <h3 className="h5 mb-1">{t('home.contact.title')}</h3>
              <p className="mb-1">{t('home.contact.text')}</p>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <i className="bi bi-envelope me-2" />{CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <HowToCite />

          <div className="landing-narrow mx-auto">
            <h3 className="h5 text-center mb-3" style={{ color: 'var(--tl-roxo)' }}>{t('home.history.title')}</h3>
            <Accordion defaultActiveKey="2">
              {t('home.history.items').map((h, i) => (
                <Accordion.Item eventKey={String(i)} key={i}>
                  <Accordion.Header>{h.title}</Accordion.Header>
                  <Accordion.Body>
                    <Row className="g-3 align-items-center">
                      <Col md={5}><img src={HISTORY_IMAGES[i]} alt={h.title} className="img-fluid rounded" /></Col>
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
            <h2 className="mb-2">{t('home.cta.title')}</h2>
            <p className="mb-4 opacity-75">{t('home.cta.text')}</p>
            <Button as={Link} to="/jogos" size="lg" className="btn-laranja">
              <i className="bi bi-play-circle-fill me-2" />{t('home.nav.online')}
            </Button>
          </div>
        </Container>
      </section>

      {/* Apoio e tecnologias */}
      <section className="landing-section">
        <Container>
          <Row className="g-4 gy-5 text-center">
            <Col md={6}>
              <h2 className="landing-small-title">{t('home.support')}</h2>
              <div className="landing-logos">
                <a href="https://www.gov.br/capes" target="_blank" rel="noopener"><img src={img('capes.jpg')} alt="CAPES" /></a>
                <a href="https://www.unifal-mg.edu.br" target="_blank" rel="noopener"><img src={img('unifal.png')} alt="UNIFAL-MG" /></a>
              </div>
            </Col>
            <Col md={6}>
              <h2 className="landing-small-title">{t('home.builtWith')}</h2>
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
          <span>
            {t('home.footer.text')}
            <span className="landing-license">
              <a href={LICENSE_URL} rel="license" target="_blank">
                <img src={img('cc-by-nc-sa.svg')} alt="CC BY-NC-SA 4.0" width="88" height="31" />
              </a>
              <span>{t('home.footer.license', { url: LICENSE_URL })}</span>
            </span>
          </span>
          <div className="d-flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <i className="bi bi-envelope me-1" />{t('home.footer.contact')}
            </a>
            <a href={MANUAL_URL} target="_blank" rel="noopener">
              <i className="bi bi-book me-1" />{t('home.footer.manual')}
            </a>
            <a href="#como-citar">
              <i className="bi bi-quote me-1" />{t('home.footer.cite')}
            </a>
            <a href="https://github.com/luizedsilva/talesludos-react" target="_blank" rel="noopener">
              <i className="bi bi-github me-1" />{t('home.footer.source')}
            </a>
          </div>
        </Container>
      </footer>
    </div>
  )
}
