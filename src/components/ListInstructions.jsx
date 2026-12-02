import { useState } from 'react'
import { Button, Offcanvas, Table } from 'react-bootstrap'
import Icon from './Icon'
import { useI18n } from '../i18n'

// Ícone de cada opção; título e texto ficam em src/i18n (listInstructions.items).
const ITEMS = [
  ['pencil', 'editData'],
  ['geo-alt', 'editMap'],
  ['eye', 'details'],
  ['controller', 'preview'],
  ['save', 'save'],
  ['file-earmark-zip', 'export']
]

export default function ListInstructions() {
  const { t } = useI18n()
  const [show, setShow] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setShow(true)}>{t('common.instructions')}</Button>
      <Offcanvas show={show} onHide={() => setShow(false)}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{t('listInstructions.title')}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <p>{t('listInstructions.intro')}</p>
          <Table striped hover size="sm">
            <tbody>
              {ITEMS.map(([icon, key]) => {
                const [title, text] = t(`listInstructions.items.${key}`)
                return (
                <tr key={icon}>
                  <td><Icon name={icon} /></td>
                  <td><h6 className="mb-1">{title}</h6>{text}</td>
                </tr>
                )
              })}
            </tbody>
          </Table>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}
