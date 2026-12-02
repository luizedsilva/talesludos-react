import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Spinner, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

import Icon from '../components/Icon'
import ConfirmDialog from '../components/ConfirmDialog'
import ListInstructions from '../components/ListInstructions'
import { listProjects, loadProject, newProject, saveProject } from '../storage/project'
import { readProjectFile, PROJECT_EXT } from '../storage/files'
import { saveProjectToFile, exportGameZip, openPreview } from '../storage/actions'
import { errorMessage } from '../utils'
import { useI18n } from '../i18n'


export default function GameList() {
  const { t, locale } = useI18n()
  const formatDate = ts => (ts ? new Date(ts).toLocaleString(locale) : '')
  const [projects, setProjects] = useState(null)
  const [conflict, setConflict] = useState(null) // { incoming, existing }
  const fileInput = useRef(null)

  const refresh = useCallback(() => {
    return listProjects()
      .then(setProjects)
      .catch(err => {
        setProjects([])
        toast.error(`${t('list.listError')}: ${errorMessage(err)}`)
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { refresh() }, [refresh])

  const fail = title => err => {
    console.error(err)
    toast.error(`${title}: ${errorMessage(err)}`)
  }

  async function importProject(project) {
    await saveProject(project)
    await refresh()
    toast.success(t('list.opened', { title: project.title }))
  }

  async function onOpenFile(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    try {
      const project = await readProjectFile(file)
      const existing = await loadProject(project.id)
      if (existing) setConflict({ incoming: project, existing })
      else await importProject(project)
    } catch (err) {
      fail(t('list.openError'))(err)
    }
  }

  function resolveConflict(choice) {
    const { incoming } = conflict
    setConflict(null)
    if (choice === 'replace') {
      importProject(incoming).catch(fail(t('list.openError')))
    } else if (choice === 'copy') {
      const fresh = newProject()
      importProject({ ...incoming, id: fresh.id, title: `${incoming.title} ${t('list.copySuffix')}`, createdAt: fresh.createdAt })
        .catch(fail(t('list.openError')))
    }
  }

  function exportZip(project) {
    const id = toast.loading(t('list.exporting'))
    exportGameZip(project)
      .then(() => toast.success(t('common.exportedMoodle'), { id, duration: 10000 }))
      .catch(err => { toast.dismiss(id); fail(t('list.exportError'))(err) })
  }

  return (
    <div>
      <h1>{t('list.title')}</h1>
      <ListInstructions />
      <hr />

      <div className="mb-3 d-flex gap-2 flex-wrap">
        <Button as={Link} to="/jogos/novo/dados">
          {t('list.newGame')} <Icon name="file-earmark-plus" />
        </Button>
        <Button variant="secondary" onClick={() => fileInput.current.click()}>
          {t('list.openProject')} <Icon name="folder2-open" />
        </Button>
        <input ref={fileInput} type="file" accept={PROJECT_EXT} className="d-none" onChange={onOpenFile} />
      </div>

      <p className="text-muted small">
        {t('list.storedInfo', { ext: PROJECT_EXT })}
      </p>

      <Table bordered size="sm" responsive>
        <thead className="table-light">
          <tr>
            <th>{t('list.colTitle')}</th>
            <th style={{ width: 170 }}>{t('list.colUpdated')}</th>
            <th style={{ width: 310 }}>{t('list.colOptions')}</th>
          </tr>
        </thead>
        <tbody>
          {projects === null && (
            <tr><td colSpan={3} className="text-center text-danger py-2">
              <Spinner size="sm" className="me-2" /> {t('list.loading')}
            </td></tr>
          )}
          {projects && projects.length === 0 && (
            <tr><td colSpan={3} className="text-center text-muted py-2">
              {t('list.empty')}
            </td></tr>
          )}
          {projects && projects.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{formatDate(p.updatedAt)}</td>
              <td>
                <div className="d-flex gap-1 flex-wrap">
                  <Button size="sm" className="icon-btn" title={t('list.editData')} as={Link} to={`/jogos/${p.id}/dados`}>
                    <Icon name="pencil" />
                  </Button>
                  <Button size="sm" className="icon-btn" variant="info" title={t('list.editMap')} as={Link} to={`/jogos/${p.id}/mapa`}>
                    <Icon name="geo-alt" />
                  </Button>
                  <Button size="sm" className="icon-btn" variant="light" title={t('list.details')} as={Link} to={`/jogos/${p.id}`}>
                    <Icon name="eye" />
                  </Button>
                  <Button size="sm" className="icon-btn" variant="success" title={t('list.preview')}
                    onClick={() => openPreview(p).catch(fail(t('list.previewError')))}>
                    <Icon name="controller" />
                  </Button>
                  <Button size="sm" className="icon-btn" variant="secondary" title={t('list.saveFile')}
                    onClick={() => saveProjectToFile(p).catch(fail(t('list.saveFileError')))}>
                    <Icon name="save" />
                  </Button>
                  <Button size="sm" className="icon-btn" variant="warning" title={t('list.export')} onClick={() => exportZip(p)}>
                    <Icon name="file-earmark-zip" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        show={!!conflict}
        title={t('list.conflictTitle')}
        options={[
          { label: t('common.cancel'), value: null },
          { label: t('list.openAsCopy'), value: 'copy', variant: 'primary' },
          { label: t('list.replace'), value: 'replace', variant: 'danger' }
        ]}
        onClose={resolveConflict}
      >
        {conflict && (
          <p className="mb-0">
            {t('list.conflictText', { title: conflict.existing.title })}
          </p>
        )}
      </ConfirmDialog>
    </div>
  )
}
