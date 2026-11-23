import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSettings } from './settings'

/**
 * Transição de "abrir aplicativo": a capa do card cresce a partir da
 * posição dele até ocupar a tela e então a página do projeto aparece.
 * Dura ~0,4 s e é desligada quando o movimento reduzido está ativo.
 */

interface LaunchCtx {
  launch: (to: string, from: HTMLElement | null, image: string, accent: string) => void
}

const Ctx = createContext<LaunchCtx | null>(null)

export function LaunchProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { reducedMotion } = useSettings()
  const busy = useRef(false)

  const launch = useCallback<LaunchCtx['launch']>(
    (to, from, image, accent) => {
      if (busy.current) return
      if (reducedMotion || !from || typeof Element.prototype.animate !== 'function') {
        navigate(to)
        return
      }
      busy.current = true
      const r = from.getBoundingClientRect()
      const layer = document.createElement('div')
      layer.className = 'launch-layer'
      layer.style.setProperty('--accent', accent)
      layer.style.backgroundImage = `url("${image}")`
      document.body.appendChild(layer)

      const vw = window.innerWidth
      const vh = window.innerHeight
      const grow = layer.animate(
        [
          { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: '18px', opacity: 1 },
          { left: '0px', top: '0px', width: `${vw}px`, height: `${vh}px`, borderRadius: '0px', opacity: 1 },
        ],
        { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' },
      )
      grow.onfinish = () => {
        navigate(to)
        window.scrollTo(0, 0)
        requestAnimationFrame(() => {
          const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' })
          fade.onfinish = () => {
            layer.remove()
            busy.current = false
          }
        })
      }
    },
    [navigate, reducedMotion],
  )

  return <Ctx.Provider value={{ launch }}>{children}</Ctx.Provider>
}

export function useLaunch() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLaunch fora do LaunchProvider')
  return ctx
}
