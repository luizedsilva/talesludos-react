import { useEffect, useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import ConfirmDialog from '../components/ConfirmDialog'
import { AREAS, loadProject, removeProject } from '../storage/project'
import { errorMessage } from '../utils'
import { useI18n } from '../i18n'

export default function GameDetails() {
  const { t } = useI18n()
  const { id } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [confirm, setConfirm] = useState(false)

  useEffect(() => {
    let url = ''
    loadProject(id)
      .then(p => {
        if (!p) {
          toast.error(t('common.notFound'))
          navigate('/jogos')
          return
        }
        if (p.image) {
          url = URL.createObjectURL(p.image)
          setImageUrl(url)
        }
        setProject(p)
      })
      .catch(err => toast.error(errorMessage(err)))
    return () => { if (url) URL.revokeObjectURL(url) }
  }, [id, navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!project) return null
  const area = AREAS.find(a => a.id === project.areaId)

  function onConfirm(value) {
    setConfirm(false)
    if (!value) return
    removeProject(id)
      .then(() => navigate('/jogos'))
      .catch(err => toast.error(`${t('details.deleteError')}: ${errorMessage(err)}`))
  }

  return (
    <div>
      <h1 className="game-details-title">{project.title}</h1>
      <Card body className="game-details">
        <div className="game-details-body mb-3">
          {imageUrl && <img src={imageUrl} className="game-details-image" alt={t('details.imageAlt')} />}
          <div className="game-details-text">
            {project.author && <p className="text-muted mb-1">{t('details.author', { author: project.author })}</p>}
            {area && <p className="text-muted mb-2">{t('details.area', { area: t(`areas.${area.id}`) })}</p>}
            <div className="game-description" dangerouslySetInnerHTML={{ __html: project.description }} />
          </div>
        </div>
        <div className="d-flex gap-2">
          <Button onClick={() => navigate('/jogos')}>{t('common.back')}</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>{t('common.delete')}</Button>
        </div>
      </Card>

      <ConfirmDialog
        show={confirm}
        title={t('details.deleteTitle')}
        options={[
          { label: t('common.no'), value: false },
          { label: t('common.yesDelete'), value: true, variant: 'danger' }
        ]}
        onClose={onConfirm}
      >
        {t('details.deleteText', { title: project.title })}
      </ConfirmDialog>
    </div>
  )
}
