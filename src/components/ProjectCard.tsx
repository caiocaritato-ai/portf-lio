import { forwardRef, useRef, type KeyboardEvent } from 'react'
import type { Project } from '../data/projects'
import { useLaunch } from '../lib/launch'
import { useSettings } from '../lib/settings'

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
  const videoRef = useRef<HTMLVideoElement>(null)
  const { motion } = useSettings()
  const href = `/projetos/${project.slug}`

  // Prévia em vídeo: toca sem som ao passar o mouse (ou ao focar pelo teclado) e volta ao início ao sair.
  // Como só começa por ação da pessoa, ela toca mesmo com animações reduzidas no sistema;
  // fica desligada apenas se a pessoa escolher "Animações: Reduzidas" nas Configurações do site.
  // Em telas de toque não existe "passar o mouse", então o card mostra só a capa e o selo de vídeo.
  const startPreview = () => {
    const v = videoRef.current
    if (!v || motion === 'reduced' || !window.matchMedia('(hover: hover)').matches) return
    // Navegadores só deixam o vídeo começar sozinho se ele estiver mudo de forma explícita
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    v.playsInline = true
    const attempt = v.play()
    if (attempt) {
      attempt.catch(() => {
        // Se a primeira tentativa falhar (vídeo ainda carregando), tenta de novo quando houver dados
        v.addEventListener('canplay', () => v.play().catch(() => {}), { once: true })
        v.load()
      })
    }
  }
  const stopPreview = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    v.currentTime = 0
  }

  return (
    <a
      ref={ref}
      href={href}
      className={`game-card game-card--${variant}`}
      style={{ ['--accent' as string]: project.accent }}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      onFocus={() => {
        onFocus?.()
        startPreview()
      }}
      onBlur={stopPreview}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        launch(href, coverRef.current, project.cover, project.accent)
      }}
    >
      <div className="game-card__cover" ref={coverRef}>
        <img
          src={project.cardCover ?? project.cover}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.coverPosition ?? 'center' }}
          draggable={false}
        />
        {project.previewVideo && (
          <video
            ref={videoRef}
            className="game-card__video"
            src={project.previewVideo}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={(e) => e.currentTarget.classList.add('is-playing')}
            onPause={(e) => e.currentTarget.classList.remove('is-playing')}
          />
        )}
        <span className="game-card__badge">{project.classification}</span>
        {project.previewVideo && (
          <span className="game-card__video-badge">
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" />
            </svg>
            Vídeo
          </span>
        )}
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
