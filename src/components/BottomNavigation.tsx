import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { IconDoc, IconFolder, IconGallery, IconGear, IconMail } from './Icons'

const items = [
  { to: '/projetos', label: 'Biblioteca', Icon: IconFolder, match: (p: string) => p.startsWith('/projetos') },
  { to: '/curriculo', label: 'Currículo', Icon: IconDoc, match: (p: string) => p === '/curriculo' },
  { to: '/contato', label: 'Contato', Icon: IconMail, match: (p: string) => p === '/contato' },
  { to: '/galeria', label: 'Galeria', Icon: IconGallery, match: (p: string) => p === '/galeria' },
]

export function BottomNavigation({ settingsOpen, onOpenSettings }: { settingsOpen: boolean; onOpenSettings: () => void }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === '/'

  return (
    <nav className="dock" aria-label="Navegação principal">
      <button
        type="button"
        className="dock__hint dock__hint--left"
        onClick={() => (window.history.length > 1 && !isHome ? navigate(-1) : navigate('/'))}
        disabled={isHome}
        aria-label="Voltar"
      >
        <span className="hint-key">B</span> Voltar
      </button>

      <div className="dock__tray">
        {items.map(({ to, label, Icon, match }) => {
          const active = !settingsOpen && match(pathname)
          return (
            <NavLink key={to} to={to} className={`dock__item${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
              <span className="dock__btn">
                <Icon size={34} />
              </span>
              <span className="dock__label">{label}</span>
            </NavLink>
          )
        })}
        <button
          type="button"
          className={`dock__item${settingsOpen ? ' is-active' : ''}`}
          onClick={onOpenSettings}
          aria-haspopup="dialog"
          aria-expanded={settingsOpen}
        >
          <span className="dock__btn">
            <IconGear size={34} />
          </span>
          <span className="dock__label">Configurações</span>
        </button>
      </div>

      <span className="dock__hint dock__hint--right" aria-hidden="true">
        <span className="hint-key">A</span> Selecionar
      </span>
    </nav>
  )
}
