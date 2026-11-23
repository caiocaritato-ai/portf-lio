import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ThemePref = 'system' | 'light' | 'dark'
export type MotionPref = 'system' | 'full' | 'reduced'

interface Settings {
  theme: ThemePref
  motion: MotionPref
  texture: boolean
  pointer: boolean
}

interface Ctx extends Settings {
  set: (patch: Partial<Settings>) => void
  /** true quando as animações devem ser reduzidas (preferência do site ou do sistema) */
  reducedMotion: boolean
}

const DEFAULTS: Settings = { theme: 'light', motion: 'system', texture: true, pointer: true }
const KEY = 'mcs-settings-v2'

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    /* armazenamento indisponível: segue com o padrão */
  }
  return DEFAULTS
}

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

const SettingsContext = createContext<Ctx | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load)
  const systemDark = useMedia('(prefers-color-scheme: dark)')
  const systemReduced = useMedia('(prefers-reduced-motion: reduce)')

  const theme = settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : settings.theme
  const reducedMotion = settings.motion === 'system' ? systemReduced : settings.motion === 'reduced'

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.motion = reducedMotion ? 'reduced' : 'full'
    root.dataset.texture = settings.texture ? 'on' : 'off'
  }, [theme, reducedMotion, settings.texture])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      /* ignora */
    }
  }, [settings])

  const value = useMemo<Ctx>(
    () => ({ ...settings, reducedMotion, set: (patch) => setSettings((s) => ({ ...s, ...patch })) }),
    [settings, reducedMotion],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings fora do SettingsProvider')
  return ctx
}
