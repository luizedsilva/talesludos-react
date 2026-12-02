import { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { isTouchDevice } from '../utils'
import { useI18n } from '../i18n'

// O texto das instruções (com ícones e GIFs) fica em src/i18n, em mapInstructions.body.
export default function MapInstructions() {
  const { t } = useI18n()
  const [show, setShow] = useState(false)
  const touch = isTouchDevice()

  return (
    <>
      <Button variant="secondary" onClick={() => setShow(true)}>{t('common.instructions')}</Button>
      <Modal show={show} onHide={() => setShow(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>{t('mapInstructions.title')}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4">{t('mapInstructions.body', { touch })}</Modal.Body>
      </Modal>
    </>
  )
}
