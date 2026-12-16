import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'

// Na versão de visualização (página do claude.ai) a navegação fica em memória, sem mudar o endereço
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter
import { BottomNavigation } from './components/BottomNavigation'
import { Header } from './components/Header'
import { SettingsPanel } from './components/SettingsPanel'
import { WiiPointer } from './components/WiiPointer'
import { LaunchProvider } from './lib/launch'
import { SettingsProvider } from './lib/settings'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { Library } from './pages/Library'
import { NotFound } from './pages/NotFound'
import { ProjectDetail } from './pages/ProjectDetail'
import { Resume } from './pages/Resume'
import { getProject } from './data/projects'
import { SYSTEM_NAME } from './data/config'
import { profile } from './data/profile'

const titles: Record<string, string> = {
  '/': `${profile.fullName} — Portfólio`,
  '/projetos': 'Biblioteca',
  '/sobre': 'Sobre mim',
  '/curriculo': 'Currículo',
  '/contato': 'Contato',
  '/galeria': 'Galeria',
}

function Shell() {
  const location = useLocation()
  const navigate = useNavigate()
  const [settingsOpen, setSettingsOpen] = useState(false)
  // "Interface ligando": animação de entrada só ao abrir o site (não a cada troca de tela)
  const [booting, setBooting] = useState(true)
  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1300)
    return () => window.clearTimeout(t)
  }, [])
  const openSettings = useCallback(() => setSettingsOpen(true), [])
  const closeSettings = useCallback(() => setSettingsOpen(false), [])

  // Título da aba e scroll ao trocar de tela
  useEffect(() => {
    const slug = location.pathname.match(/^\/projetos\/(.+)/)?.[1]
    const project = getProject(slug)
    const t = project ? project.title : titles[location.pathname]
    document.title = t && location.pathname !== '/' ? `${t} · ${profile.fullName}` : t ?? SYSTEM_NAME
    document.querySelector('.screen')?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  // Esc volta uma tela (botão "B")
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || settingsOpen || document.querySelector('.modal')) return
      if (location.pathname !== '/') navigate(window.history.length > 1 ? -1 : ('/' as never))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [location.pathname, navigate, settingsOpen])

  const isHome = location.pathname === '/'

  return (
    <div className={`system${isHome ? ' system--home' : ''}${booting ? ' is-booting' : ''}`}>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header onOpenSettings={openSettings} />
      <main id="conteudo" className="screen" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Library />} />
          <Route path="/projetos/:slug" element={<ProjectDetail />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/curriculo" element={<Resume />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <BottomNavigation settingsOpen={settingsOpen} onOpenSettings={openSettings} />
      <SettingsPanel open={settingsOpen} onClose={closeSettings} />
      <WiiPointer />
    </div>
  )
}

export default function App() {
  return (
    <SettingsProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LaunchProvider>
          <Shell />
        </LaunchProvider>
      </Router>
    </SettingsProvider>
  )
}
