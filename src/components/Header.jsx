import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import { useI18n } from '../i18n'
import LanguageSwitcher from './LanguageSwitcher'

// Sobre o fundo roxo, a marca usa a versão "fundo colorido" (manual da marca).
// A bandeira do idioma fica sempre visível no canto direito, fora do menu recolhível.
export default function Header() {
  const { t } = useI18n()
  return (
    <Navbar expand="lg" variant="dark" className="app-navbar">
      <Container fluid className="px-3">
        <Navbar.Brand as={Link} to="/" title={t('header.home')}>
          <img src={`${import.meta.env.BASE_URL}images/marca/logo-fundo-colorido.svg`} alt="Tales Ludos" />
        </Navbar.Brand>
        <div className="d-flex align-items-center gap-2 ms-auto order-lg-last">
          <LanguageSwitcher />
          <Navbar.Toggle aria-controls="nav-collapse" />
        </div>
        <Navbar.Collapse id="nav-collapse">
          <Nav className="ms-lg-3">
            <Nav.Link as={NavLink} to="/jogos" end>{t('header.myGames')}</Nav.Link>
            <Nav.Link as={NavLink} to="/jogos/novo/dados">{t('header.newGame')}</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
