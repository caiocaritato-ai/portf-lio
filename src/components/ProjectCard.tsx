import { forwardRef, useRef, type KeyboardEvent } from 'react'
import type { Project } from '../data/projects'
import { useLaunch } from '../lib/launch'

interface Props {
  project: Project
  /** Na biblioteca o card mostra mais texto; no carrossel ele é mais compacto */
  variant?: 'carousel' | 'library'
  tabIndex?: number
  onKeyDown?: (e: KeyboardEvent<HTMLAnchorElement>) => void
  onFocus?: () => void
}

export const ProjectCard = forwardRef<HTMLAnchorElement, Props>(function ProjectCard(
  { project, variant = 'carousel', tabIndex, onKeyDown, onFocus },
  ref,
) {
  const { launch } = useLaunch()
  const coverRef = useRef<HTMLDivElement>(null)
  const href = `/projetos/${project.slug}`

  return (
    <a
      ref={ref}
      href={href}
      className={`game-card game-card--${variant}`}
      style={{ ['--accent' as string]: project.accent }}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        launch(href, coverRef.current, project.cover, project.accent)
      }}
    >
      <div className="game-card__cover" ref={coverRef}>
        <img
          src={project.cover}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.coverPosition ?? 'center' }}
          draggable={false}
        />
        <span className="game-card__badge">{project.classification}</span>
        <span className="game-card__gloss" aria-hidden="true" />
      </div>
      <div className="game-card__label">
        <strong className="game-card__title">{project.title}</strong>
        <span className="game-card__sub">{project.label}</span>
        {variant === 'library' ? (
          <>
            {project.year && <span className="game-card__cat">{project.year}</span>}
            <p className="game-card__summary">{project.summary}</p>
          </>
        ) : (
          <p className="game-card__summary game-card__summary--short">{project.summary}</p>
        )}
      </div>
    </a>
  )
})
