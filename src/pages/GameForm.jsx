import { useEffect, useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import RichTextEditor from '../components/RichTextEditor'
import { AREAS, newProject, loadProject, saveProject } from '../storage/project'
import { errorMessage } from '../utils'
import { useI18n } from '../i18n'

export default function GameForm() {
  const { t } = useI18n()
  const { id } = useParams()
  const isNew = id === 'novo'
  const navigate = useNavigate()
  const [project, setProject] = useState(() => (isNew ? newProject() : null))
  const [imageUrl, setImageUrl] = useState('')
  const [saving, setSaving] = useState(false)

  // Carrega o projeto existente.
  useEffect(() => {
    if (isNew) return
    let cancelled = false
    loadProject(id)
      .then(p => {
        if (cancelled) return
        if (!p) {
          toast.error(t('common.notFound'))
          navigate('/jogos')
          return
        }
        setProject(p)
      })
      .catch(err => toast.error(errorMessage(err)))
    return () => { cancelled = true }
  }, [id, isNew, navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  // URL temporária para mostrar a imagem escolhida.
  useEffect(() => {
    if (!project || !project.image) {
      setImageUrl('')
      return
    }
    const url = URL.createObjectURL(project.image)
    setImageUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [project && project.image])

  if (!project) return null

  const update = fields => setProject(p => ({ ...p, ...fields }))

  function onFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    // Guarda como Blob simples (portável para o IndexedDB e para o arquivo de projeto).
    update({ image: new Blob([file], { type: file.type }), imageName: file.name })
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!project.image) {
      toast.error(t('form.imageRequired'))
      return
    }
    setSaving(true)
    try {
      const saved = await saveProject(project)
      navigate(`/jogos/${saved.id}/mapa`)
    } catch (err) {
      console.error(err)
      toast.error(`${t('form.saveError')}: ${errorMessage(err)}`)
      setSaving(false)
    }
  }

  return (
    <div className="container">
      <h1>{isNew ? t('form.newTitle') : t('form.editTitle')}</h1>
      <Form onSubmit={onSubmit}>
        <Form.Group className="mb-3" controlId="titulo">
          <Form.Label>{t('form.titleLabel')}</Form.Label>
          <Form.Control
            type="text"
            required
            placeholder={t('form.titlePlaceholder')}
            value={project.title}
            onChange={e => update({ title: e.target.value })}
          />
          <Form.Text>{t('form.titleHelp')}</Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="autor">
          <Form.Label>{t('form.authorLabel')}</Form.Label>
          <Form.Control
            type="text"
            placeholder={t('form.authorPlaceholder')}
            value={project.author}
            onChange={e => update({ author: e.target.value })}
          />
          <Form.Text>{t('form.authorHelp')}</Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>{t('form.descriptionLabel')}</Form.Label>
          <RichTextEditor value={project.description} onChange={html => update({ description: html })} />
          <Form.Text>{t('form.descriptionHelp')}</Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="imagem">
          <Form.Label>{t('form.imageLabel')}</Form.Label>
          <Form.Control type="file" accept="image/jpeg, image/png" onChange={onFileChange} isValid={!!project.image} />
          <Form.Text>
            {t('form.imageHelp')}{project.imageName ? t('form.imageCurrent', { name: project.imageName }) : ''}
          </Form.Text>
          {imageUrl && <img src={imageUrl} className="d-block p-3" width={200} alt={t('form.imageAlt')} />}
        </Form.Group>

        <Form.Group className="mb-3" controlId="area">
          <Form.Label>{t('form.areaLabel')}</Form.Label>
          <Form.Select
            required
            value={project.areaId ?? ''}
            onChange={e => update({ areaId: e.target.value ? Number(e.target.value) : null })}
          >
            <option value="" disabled>{t('form.areaChoose')}</option>
            {AREAS.map(a => <option key={a.id} value={a.id}>{t(`areas.${a.id}`)}</option>)}
          </Form.Select>
          <Form.Text>{t('form.areaHelp')}</Form.Text>
        </Form.Group>

        <Button type="submit" disabled={saving} className="me-2">{t('form.submit')}</Button>
        <Button variant="warning" onClick={() => navigate('/jogos')}>{t('common.cancel')}</Button>
      </Form>
    </div>
  )
}
