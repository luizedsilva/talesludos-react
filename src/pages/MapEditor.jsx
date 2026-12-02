import { useCallback, useEffect, useRef, useState } from 'react'
import { Badge, Button, ButtonGroup, Card, ToggleButton } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import GameCanvas from '../components/GameCanvas'
import StepEditor from '../components/StepEditor'
import ConfirmDialog from '../components/ConfirmDialog'
import MapInstructions from '../components/MapInstructions'
import Icon from '../components/Icon'
import { loadProject, saveProject } from '../storage/project'
import {
  normalizeGame, addMark, moveMark, deleteMark, swapSteps, getStep, setStep,
  missingSteps, challengeTypeLabel
} from '../storage/gameModel'
import { saveProjectToFile, exportGameZip, openPreview } from '../storage/actions'
import { isTouchDevice, errorMessage } from '../utils'
import { useI18n } from '../i18n'

const AUTOSAVE_MS = 1500

export default function MapEditor() {
  const { t, locale } = useI18n()
  const { id } = useParams()
  const navigate = useNavigate()

  const [project, setProject] = useState(null) // dados do projeto (sem alterações do jogo)
  const [game, setGame] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [mode, setMode] = useState('add')
  const [selected, setSelected] = useState(-1)
  const [showAll, setShowAll] = useState(false)
  const [openStep, setOpenStep] = useState(-1) // etapa aberta na lista "todos os desafios"
  const [toDelete, setToDelete] = useState(-1)
  const [busy, setBusy] = useState(false)
  const [savedAt, setSavedAt] = useState('')
  const touch = isTouchDevice()

  // ---- carregar -----------------------------------------------------------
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
        } else {
          toast(t('map.noImage'), { icon: '⚠️' })
        }
        setProject(p)
        setGame(normalizeGame(p.game))
      })
      .catch(err => toast.error(errorMessage(err)))
    return () => { if (url) URL.revokeObjectURL(url) }
  }, [id, navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  // ---- gravação ------------------------------------------------------------
  const latest = useRef({ project: null, game: null })
  latest.current = { project, game }
  const timer = useRef(null)
  const dirty = useRef(false)

  const persist = useCallback(async () => {
    clearTimeout(timer.current)
    timer.current = null
    const { project: p, game: g } = latest.current
    if (!p || !g) return null
    dirty.current = false
    const saved = await saveProject({ ...p, game: g })
    setSavedAt(saved.updatedAt)
    return saved
  }, [])

  // Gravação automática após cada alteração no jogo.
  const changeGame = useCallback(fn => {
    setGame(g => fn(g))
    dirty.current = true
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      persist().catch(err => console.error('Falha na gravação automática', err))
    }, AUTOSAVE_MS)
  }, [persist])

  // Ao sair da página, grava o que estiver pendente.
  useEffect(() => () => {
    if (dirty.current) persist().catch(err => console.error(err))
  }, [persist])

  if (!project || !game) return null

  const missing = missingSteps(game)

  // ---- ações no mapa ---------------------------------------------------------
  function chooseMode(m) {
    setMode(m)
    setSelected(-1)
    setShowAll(false)
    setOpenStep(-1)
  }

  function finishStep(index, scene, challenge) {
    changeGame(g => setStep(g, index, scene, challenge))
    setSelected(-1)
    setOpenStep(-1)
    toast.success(t('map.stepDone', { n: index + 1 }))
  }

  function confirmDelete(ok) {
    const index = toDelete
    setToDelete(-1)
    if (!ok) return
    changeGame(g => deleteMark(g, index))
    setSelected(-1)
    setOpenStep(-1)
  }

  function moveStep(index, delta) {
    changeGame(g => swapSteps(g, index, index + delta))
    if (openStep === index) setOpenStep(index + delta)
    else if (openStep === index + delta) setOpenStep(index)
  }

  // ---- botões de gravar / visualizar / exportar -------------------------------
  function warnIfIncomplete() {
    if (game.marks.coords.length === 0) {
      toast(t('map.noMarks'), { icon: '⚠️' })
      return false
    }
    if (missing.length) {
      toast(t('map.missingWarn', { list: missing.map(i => i + 1).join(', ') }), { icon: '⚠️' })
      return false
    }
    return true
  }

  async function run(task, errorTitle) {
    setBusy(true)
    try {
      await task()
    } catch (err) {
      console.error(err)
      toast.error(`${errorTitle}: ${errorMessage(err)}`)
    } finally {
      setBusy(false)
    }
  }

  const onSave = () => run(async () => {
    await persist()
    if (warnIfIncomplete()) toast.success(t('map.saved'))
  }, t('map.saveError'))

  const onPreview = () => {
    warnIfIncomplete()
    return run(() => openPreview(project, persist), t('map.previewError'))
  }

  const onSaveFile = () => run(async () => {
    await saveProjectToFile(await persist())
  }, t('map.saveFileError'))

  const onExport = () => run(async () => {
    warnIfIncomplete()
    await exportGameZip(await persist())
    toast.success(t('common.exportedMoodle'), { duration: 10000 })
  }, t('map.exportError'))

  // ---- interface -------------------------------------------------------------
  const modes = [
    { value: 'add', icon: 'plus-circle', title: t('map.modeAdd') },
    { value: 'edit', icon: 'puzzle', title: t('map.modeEdit') },
    ...(touch ? [{ value: 'move', icon: 'arrows-move', title: t('map.modeMove') }] : [])
  ]

  return (
    <div>
      <h2>{project.title}</h2>
      <p>{t('map.intro')}</p>
      <MapInstructions />
      <hr />

      <div className="d-flex gap-2 flex-wrap align-items-center">
        <ButtonGroup>
          {modes.map(m => (
            <ToggleButton
              key={m.value}
              id={`mode-${m.value}`}
              type="radio"
              variant="outline-primary"
              name="mode"
              value={m.value}
              checked={mode === m.value && !showAll}
              onChange={() => chooseMode(m.value)}
              title={m.title}
              className="icon-btn"
            >
              <Icon name={m.icon} />
            </ToggleButton>
          ))}
        </ButtonGroup>
        <Button
          variant={showAll ? 'primary' : 'outline-primary'}
          size="sm"
          disabled={game.marks.coords.length === 0}
          onClick={() => { setShowAll(s => !s); setSelected(-1); setOpenStep(-1) }}
        >
          <Icon name="list-ol" /> {t('map.showAll')}
        </Button>
        <span className="small text-muted">
          {mode === 'add' && t('map.hintAdd')}
          {mode === 'edit' && t('map.hintEdit')}
          {mode === 'move' && t('map.hintMove')}
        </span>
      </div>

      {imageUrl && (
        <GameCanvas
          imageUrl={imageUrl}
          marks={game.marks.coords}
          missing={missing}
          labels={{ start: t('map.start'), end: t('map.end') }}
          mode={mode}
          selected={showAll ? openStep : selected}
          onAdd={(x, y) => changeGame(g => addMark(g, x, y))}
          onSelect={i => { setShowAll(false); setSelected(i) }}
          onMove={(i, x, y) => changeGame(g => moveMark(g, i, x, y))}
        />
      )}
      {game.marks.coords.length > 0 && (
        <div className="trilha-legenda" aria-label={t('map.legendAria')}>
          <span><i className="trilha-no trilha-no-pronto" />{t('map.legendReady')}</span>
          <span><i className="trilha-no trilha-no-incompleto" />{t('map.legendMissing')}</span>
          <span><i className="trilha-no trilha-no-selecionado" />{t('map.legendSelected')}</span>
          <span className="text-body-secondary">{t('map.legendNote')}</span>
        </div>
      )}
      {missing.length > 0 && (
        <p className="small text-danger mb-1">
          {t('map.missing', { list: missing.map(i => i + 1).join(', ') })}
        </p>
      )}

      {/* edição da marca selecionada no mapa */}
      {!showAll && mode === 'edit' && selected !== -1 && (
        <StepEditor
          key={`sel-${selected}`}
          index={selected}
          initial={getStep(game, selected)}
          onFinish={(scene, challenge) => finishStep(selected, scene, challenge)}
          onDelete={() => setToDelete(selected)}
          onCancel={() => setSelected(-1)}
        />
      )}

      {/* lista de todas as etapas */}
      {showAll && (
        <div className="my-3">
          {game.marks.coords.map((_, i) => {
            const step = game.challenges.find(c => c.id === i + 1)
            return (
              <Card key={i} className="mb-2">
                <Card.Header className="d-flex align-items-center gap-2">
                  <div
                    className="challenge-card-header flex-grow-1"
                    onClick={() => setOpenStep(openStep === i ? -1 : i)}
                  >
                    <Icon name={openStep === i ? 'dash-lg' : 'plus-lg'} />{' '}
                    <strong>{t('map.stepCard', { n: i + 1 })}</strong>{' '}
                    {step
                      ? <Badge bg="secondary">{challengeTypeLabel(step.type)}</Badge>
                      : <Badge bg="danger">{t('map.noChallenge')}</Badge>}
                  </div>
                  <Button size="sm" variant="light" disabled={i === 0} onClick={() => moveStep(i, -1)} title={t('map.moveUp')}>
                    <Icon name="chevron-up" />
                  </Button>
                  <Button size="sm" variant="light" disabled={i === game.marks.coords.length - 1} onClick={() => moveStep(i, 1)} title={t('map.moveDown')}>
                    <Icon name="chevron-down" />
                  </Button>
                </Card.Header>
                {openStep === i && (
                  <Card.Body className="p-0 px-2">
                    <StepEditor
                      key={`list-${i}-${step ? step.type : 0}`}
                      index={i}
                      initial={getStep(game, i)}
                      onFinish={(scene, challenge) => finishStep(i, scene, challenge)}
                      onDelete={() => setToDelete(i)}
                      onCancel={() => setOpenStep(-1)}
                    />
                  </Card.Body>
                )}
              </Card>
            )
          })}
        </div>
      )}

      <div className="d-flex gap-2 flex-wrap align-items-center my-3">
        <Button onClick={onSave} disabled={busy}><Icon name="check2" /> {t('map.save')}</Button>
        <Button variant="success" onClick={onPreview} disabled={busy}><Icon name="controller" /> {t('map.preview')}</Button>
        <Button variant="secondary" onClick={onSaveFile} disabled={busy}><Icon name="save" /> {t('map.saveFile')}</Button>
        <Button variant="warning" onClick={onExport} disabled={busy}><Icon name="file-earmark-zip" /> {t('map.export')}</Button>
        <Button variant="light" as={Link} to="/jogos">{t('map.backToList')}</Button>
        {savedAt && <small className="text-muted">{t('map.savedAt', { time: new Date(savedAt).toLocaleTimeString(locale) })}</small>}
      </div>

      <ConfirmDialog
        show={toDelete !== -1}
        title={t('map.deleteTitle')}
        options={[
          { label: t('common.no'), value: false },
          { label: t('common.yesDelete'), value: true, variant: 'danger' }
        ]}
        onClose={confirmDelete}
      >
        {t('map.deleteText', { n: toDelete + 1 })}
      </ConfirmDialog>
    </div>
  )
}
