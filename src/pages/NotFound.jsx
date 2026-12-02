import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <div className="notfound">
      <img src={`${import.meta.env.BASE_URL}images/marca/icone-mapa-laranja.webp`} alt="" />
      <h1>{t('notFound.title')}</h1>
      <p className="text-body-secondary mb-4">{t('notFound.text')}</p>
      <div className="d-flex gap-2 justify-content-center flex-wrap">
        <Button as={Link} to="/">{t('notFound.home')}</Button>
        <Button as={Link} to="/jogos" variant="secondary">{t('notFound.myGames')}</Button>
      </div>
    </div>
  )
}
