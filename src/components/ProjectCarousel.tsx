import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { IconChevronLeft, IconChevronRight, IconGrid } from './Icons'
import { ProjectCard } from './ProjectCard'

export function ProjectCarousel() {
  const track = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLAnchorElement | null)[]>([])
  const [focusIndex, setFocusIndex] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 12, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 12 })
  }, [])

  useEffect(() => {
    updateEdges()
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', updateEdges, { passive: true })
    window.addEventListener('resize', updateEdges)
    return () => {
      el.removeEventListener('scroll', updateEdges)
      window.removeEventListener('resize', updateEdges)
    }
  }, [updateEdges])

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  // Navegação por teclado: setas movem a seleção entre os cards
  const onKey = (i: number) => (e: KeyboardEvent<HTMLAnchorElement>) => {
    let next = i
    if (e.key === 'ArrowRight') next = Math.min(projects.length - 1, i + 1)
    else if (e.key === 'ArrowLeft') next = Math.max(0, i - 1)
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = projects.length - 1
    else return
    e.preventDefault()
    setFocusIndex(next)
    cards.current[next]?.focus()
    cards.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }

  return (
    <section className="panel library-panel" aria-labelledby="projects-title">
      <div className="panel__head">
        <h2 id="projects-title" className="panel__title">
          <IconGrid size={26} className="panel__title-icon" />
          Meus Projetos
        </h2>
        <p className="carousel__hint">
          <kbd>←</kbd> <kbd>→</kbd> navegar · <kbd>Enter</kbd> abrir
        </p>
        <Link to="/projetos" className="link-more">
          Ver todos os projetos <IconChevronRight size={18} />
        </Link>
      </div>

      <div className="carousel">
        <button type="button" className="round-btn carousel__arrow" onClick={() => page(-1)} disabled={edges.start} aria-label="Projetos anteriores">
          <IconChevronLeft size={26} />
        </button>

        <div className="carousel__track" ref={track} role="list" aria-label="Projetos em destaque">
          {projects.map((p, i) => (
            <div role="listitem" className="carousel__item" key={p.slug}>
              <ProjectCard
                ref={(el) => {
                  cards.current[i] = el
                }}
                project={p}
                tabIndex={i === focusIndex ? 0 : -1}
                onKeyDown={onKey(i)}
                onFocus={() => setFocusIndex(i)}
              />
            </div>
          ))}
        </div>

        <button type="button" className="round-btn carousel__arrow" onClick={() => page(1)} disabled={edges.end} aria-label="Próximos projetos">
          <IconChevronRight size={26} />
        </button>
      </div>
    </section>
  )
}
