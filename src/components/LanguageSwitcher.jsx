// Seletor de idioma: a bandeira da língua atual no canto superior direito; ao clicar,
// abre a lista das quatro línguas.
import { Dropdown } from 'react-bootstrap'
import { LANGUAGES, useI18n } from '../i18n'

// Bandeiras simplificadas, desenhadas em SVG (os emojis de bandeira não aparecem no Windows).
const FLAGS = {
  pt: (
    <svg viewBox="0 0 20 14" preserveAspectRatio="xMidYMid slice">
      <rect width="20" height="14" fill="#009c3b" />
      <path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#ffdf00" />
      <circle cx="10" cy="7" r="3.4" fill="#002776" />
      <path d="M6.7 6.3c2.2-.6 4.6-.2 6.6 1.2" stroke="#fff" strokeWidth=".7" fill="none" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0 0 30" stroke="#c8102e" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice">
      <rect width="3" height="2" fill="#aa151b" />
      <rect y=".5" width="3" height="1" fill="#f1bf00" />
    </svg>
  ),
  fr: (
    <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice">
      <rect width="1" height="2" fill="#002395" />
      <rect x="1" width="1" height="2" fill="#fff" />
      <rect x="2" width="1" height="2" fill="#ed2939" />
    </svg>
  )
}

export function Flag({ code }) {
  return <span className="lang-flag" aria-hidden="true">{FLAGS[code]}</span>
}

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useI18n()
  const currentName = LANGUAGES.find(l => l.code === lang).name
  return (
    <Dropdown align="end" className={`lang-switcher ${className}`}>
      <Dropdown.Toggle
        variant="link"
        className="lang-toggle"
        aria-label={`${t('language.label')}: ${currentName}`}
        title={t('language.label')}
      >
        <Flag code={lang} />
      </Dropdown.Toggle>
      <Dropdown.Menu>
        {LANGUAGES.map(l => (
          <Dropdown.Item
            key={l.code}
            as="button"
            lang={l.htmlLang}
            active={l.code === lang}
            aria-current={l.code === lang ? 'true' : undefined}
            onClick={() => setLang(l.code)}
            className="d-flex align-items-center gap-2"
          >
            <Flag code={l.code} />
            {l.name}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  )
}
