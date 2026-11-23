import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../lib/settings'

/**
 * Ponteiro em forma de mão (estilo controle apontado para a tela).
 * - Só aparece em computador (mouse/trackpad). Em toque, o site usa o padrão.
 * - Nunca bloqueia cliques: o desenho tem pointer-events: none.
 * - Ao passar sobre algo clicável, o elemento recebe a classe `is-pointed`
 *   (brilho azul, ver shell.css) e a mão inclina levemente.
 * - Pode ser desligado em Configurações → Ponteiro.
 */

const INTERACTIVE =
  'a[href], button, [role="button"], [role="tab"], [role="radio"], summary, label, select, input, textarea, [tabindex]:not([tabindex="-1"])'

// ponto da ponta do dedo dentro do desenho (px, no tamanho renderizado)
const HOTSPOT = { x: 21, y: 3 }

function canUse() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function WiiPointer() {
  const { pointer, reducedMotion } = useSettings()
  const [supported, setSupported] = useState(canUse)
  const el = useRef<HTMLDivElement>(null)
  const enabled = pointer && supported

  useEffect(() => {
    const m = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => setSupported(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('wii-pointer')

    const node = el.current!
    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let raf = 0
    let pointed: Element | null = null
    let visible = false
    // suavização: 1 = sem atraso. Valores menores deixam o movimento "flutuante".
    const ease = reducedMotion ? 1 : 0.38

    const tick = () => {
      pos.x += (target.x - pos.x) * ease
      pos.y += (target.y - pos.y) * ease
      node.style.transform = `translate3d(${pos.x - HOTSPOT.x}px, ${pos.y - HOTSPOT.y}px, 0)`
      if (Math.abs(target.x - pos.x) > 0.1 || Math.abs(target.y - pos.y) > 0.1) raf = requestAnimationFrame(tick)
      else raf = 0
    }

    const setPointed = (next: Element | null) => {
      if (next === pointed) return
      pointed?.classList.remove('is-pointed')
      next?.classList.add('is-pointed')
      pointed = next
      node.classList.toggle('is-over', !!next)
    }

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        pos.x = target.x
        pos.y = target.y
        node.classList.add('is-visible')
      }
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE) ?? null
      setPointed(hit && !(hit as HTMLButtonElement).disabled && hit.getAttribute('aria-disabled') !== 'true' ? hit : null)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onDown = () => node.classList.add('is-press')
    const onUp = () => node.classList.remove('is-press')
    const onLeave = () => {
      visible = false
      node.classList.remove('is-visible')
      setPointed(null)
    }
    // quando a página muda, o elemento apontado pode sumir
    const onClick = () => window.setTimeout(() => pointed && !pointed.isConnected && setPointed(null), 50)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('click', onClick)
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('wii-pointer')
      setPointed(null)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('click', onClick)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled, reducedMotion])

  if (!enabled) return null

  return (
    <div ref={el} className="pointer" aria-hidden="true">
      <div className="pointer__hand">
        <svg viewBox="0 0 64 80" width="56" height="70">
          <defs>
            <linearGradient id="hand-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset=".6" stopColor="#f3f5f8" />
              <stop offset="1" stopColor="#d4dae2" />
            </linearGradient>
            <linearGradient id="badge-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5cc0ff" />
              <stop offset="1" stopColor="#0a6fd8" />
            </linearGradient>
          </defs>
          {/* mão: indicador levantado, demais dedos dobrados, polegar ao lado */}
          <path
            d="M22 9c0-4.4 2.7-7 6-7s6 2.6 6 7v21.5c1.4-1.6 3.6-2.4 5.6-2.1 2 .3 3.6 1.5 4.3 3.2 1.3-1.3 3.4-1.9 5.4-1.4 2.4.6 4 2.6 4.1 5 1.2-.7 2.8-.9 4.2-.4 2.1.8 3.4 2.8 3.4 5.2V52c0 10-7.6 17-17.5 17h-8.2c-8 0-13.6-4.4-16.4-11.2L8.6 47c-1.6-3.4-.4-7 2.6-8.3 2.9-1.3 6 .1 7.6 3l3.2 5.6Z"
            fill="url(#hand-fill)"
            stroke="#111"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* juntas dos dedos */}
          <path d="M34 30.5v9M43.8 31.6v8.6M53.3 35v7" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 6.5c1-1.4 2.8-1.6 4-.6" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".9" />
          {/* selo azul com o número 1 */}
          <circle cx="38" cy="64" r="11.5" fill="url(#badge-fill)" stroke="#111" strokeWidth="2.6" />
          <path d="M35.2 59.4l4-2.6v14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    </div>
  )
}
