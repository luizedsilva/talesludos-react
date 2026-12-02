// Internacionalização da ferramenta (português, inglês, espanhol e francês).
//
// Os textos ficam em um dicionário por língua (pt.jsx, en.jsx, es.jsx, fr.jsx), com as
// mesmas chaves. Um valor pode ser:
//  - texto, com parâmetros entre chaves: 'Etapa {n} finalizada';
//  - função que recebe os parâmetros e devolve texto ou JSX (plural, trechos com ícones);
//  - JSX, lista ou objeto (blocos da página inicial).
// Chave ausente numa língua cai no português; ausente também no português, aparece a própria chave.
//
// Nos componentes, use o hook useI18n() (o componente é redesenhado quando a língua muda).
// Fora deles (módulos de storage, mensagens de erro), use translate().
//
// A escolha fica no localStorage em 'talesludos-idioma'; a visualização e o jogo de exemplo
// (public/game) leem a mesma chave, e o jogo exportado recebe a língua em config/game.js.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import pt from './pt'
import en from './en'
import es from './es'
import fr from './fr'

export const LANGUAGES = [
  { code: 'pt', name: 'Português', htmlLang: 'pt-BR', locale: 'pt-BR' },
  { code: 'en', name: 'English', htmlLang: 'en', locale: 'en-GB' },
  { code: 'es', name: 'Español', htmlLang: 'es', locale: 'es-ES' },
  { code: 'fr', name: 'Français', htmlLang: 'fr', locale: 'fr-FR' }
]

const DICTS = { pt, en, es, fr }
const STORAGE_KEY = 'talesludos-idioma'
const DEFAULT = 'pt'

const isLang = code => Object.prototype.hasOwnProperty.call(DICTS, code)

function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // localStorage bloqueado: segue para a língua do navegador
  }
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]
  for (const p of prefs) {
    const code = String(p || '').slice(0, 2).toLowerCase()
    if (isLang(code)) return code
  }
  return DEFAULT
}

let current = detectLanguage()

export function getLanguage() {
  return current
}

export function languageInfo(code = current) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0]
}

function lookup(dict, key) {
  let v = dict
  for (const part of key.split('.')) {
    if (v == null) return undefined
    v = v[part]
  }
  return v
}

export function translate(key, params, lang = current) {
  let v = lookup(DICTS[lang], key)
  if (v === undefined) v = lookup(DICTS[DEFAULT], key)
  if (v === undefined) return key
  if (typeof v === 'function') return v(params || {})
  if (typeof v === 'string' && params) {
    return v.replace(/\{(\w+)\}/g, (m, name) => (params[name] !== undefined ? String(params[name]) : m))
  }
  return v
}

function applyToDocument(code) {
  const info = languageInfo(code)
  document.documentElement.lang = info.htmlLang
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', translate('meta.description', null, code))
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(current)

  const setLang = useCallback(code => {
    if (!isLang(code)) return
    current = code
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // sem localStorage a escolha vale só para esta visita
    }
    setLangState(code)
  }, [])

  useEffect(() => { applyToDocument(lang) }, [lang])

  const value = useMemo(() => ({
    lang,
    setLang,
    locale: languageInfo(lang).locale,
    t: (key, params) => translate(key, params, lang)
  }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
