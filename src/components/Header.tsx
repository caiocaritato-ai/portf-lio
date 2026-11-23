import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SYSTEM_NAME } from '../data/config'
import { IconBattery, IconGear, IconHome, IconWifi } from './Icons'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

export function Header({ onOpenSettings }: { onOpenSettings: () => void }) {
  const now = useClock()
  const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <header className="topbar">
      <Link to="/" className="topbar__home" aria-label="Voltar ao início">
        <span className="topbar__home-icon">
          <IconHome size={22} />
        </span>
        <span className="topbar__name">{SYSTEM_NAME}</span>
      </Link>

      <div className="topbar__status">
        <button type="button" className="topbar__icon-btn" onClick={onOpenSettings} aria-label="Abrir configurações">
          <IconGear size={20} />
        </button>
        <time className="topbar__clock" dateTime={now.toISOString()}>
          {time}
        </time>
        <span className="topbar__sys" aria-hidden="true">
          <IconWifi size={20} />
          <IconBattery size={24} />
        </span>
      </div>
    </header>
  )
}
