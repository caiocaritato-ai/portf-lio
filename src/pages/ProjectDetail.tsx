import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { IconArrowLeft, IconChevronRight } from '../components/Icons'
import { Lightbox } from '../components/Lightbox'
import { Pending } from '../components/Pending'
import { SHOW_PENDING_HINTS } from '../data/config'
import { getProject, projects, type Piece } from '../data/projects'
import { NotFound } from './NotFound'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const [open, setOpen] = useState<number | null>(null)

  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  // Só as imagens entram na visualização ampliada; vídeos tocam no próprio player
  const extras = project.extras ?? []
  const imagePieces = [...project.pieces, ...project.process, ...extras].filter((p) => !p.video)
  const lightboxItems = imagePieces.map((p) => ({ src: p.src, caption: p.caption, meta: project.title }))
  let n = 0
  const num = () => String(++n).padStart(2, '0')
  // Seções sem conteúdo só aparecem (com o aviso "A preencher") enquanto SHOW_PENDING_HINTS estiver ligado
  const show = (value: unknown) => !!value || SHOW_PENDING_HINTS

  const renderPiece = (p: Piece, i: number) => (
    <figure key={p.src + i} className={`piece piece--${p.shape}${p.cols ? ` piece--cols-${p.cols}` : ''}`}>
      {p.video ? (
        <video className="piece__video" src={p.video} poster={p.src} controls playsInline preload="metadata" aria-label={p.caption} />
      ) : (
        <button type="button" className="piece__btn" onClick={() => setOpen(imagePieces.indexOf(p))} aria-label={`Ampliar: ${p.caption}`}>
          <img src={p.src} alt={p.caption} loading="lazy" decoding="async" />
        </button>
      )}
      <figcaption>{p.caption}</figcaption>
    </figure>
  )

  return (
    <article className="project" style={{ ['--accent' as string]: project.accent }}>
      <header className="project__hero">
        <img className="project__hero-bg" src={project.cover} alt="" aria-hidden="true" />
        <div className="project__hero-inner">
          <Link to="/projetos" className="back-link">
            <IconArrowLeft size={18} /> Biblioteca
          </Link>
          <div className="project__hero-grid">
            <div className="project__cover">
              <img src={project.cover} alt={`Capa do projeto ${project.title}`} style={{ objectPosition: project.coverPosition ?? 'center' }} />
            </div>
            <div className="project__intro">
              <p className="eyebrow eyebrow--light">
                {String(idx + 1).padStart(2, '0')} · {project.category}
              </p>
              <h1 className="project__title">{project.title}</h1>
              <p className="project__label">{project.label}</p>
              <p className="project__summary">{project.summary}</p>
              <dl className="spec">
                <div>
                  <dt>Categoria</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Formato</dt>
                  <dd>{project.label}</dd>
                </div>
                <div>
                  <dt>Ano</dt>
                  <dd>{project.year ?? '—'}</dd>
                </div>
                <div>
                  <dt>Peças</dt>
                  <dd>{project.pieces.length}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <div className="project__body">
        {project.disclaimer && <p className="disclaimer">{project.disclaimer}</p>}

        <div className="project__text">
          {show(project.context) && (
            <Section num={num()} title="Contexto">
              {project.context ? <p>{project.context}</p> : <Pending what="Contexto do projeto" />}
            </Section>
          )}

          {show(project.objective) && (
            <Section num={num()} title="Briefing e objetivo">
              {project.objective ? <p>{project.objective}</p> : <Pending what="Objetivo / briefing" />}
            </Section>
          )}

          {show(project.concept) && (
          <Section num={num()} title="Conceito criativo">
            {project.concept ? (
              <>
                {project.concept.title && <p className="concept">{project.concept.title}</p>}
                <p>{project.concept.text}</p>
              </>
            ) : (
              <Pending what="Conceito criativo" />
            )}
          </Section>
          )}

          {show(project.development) && (
            <Section num={num()} title="Desenvolvimento">
              {project.development?.map((t, i) => <p key={i}>{t}</p>) ?? <Pending what="Desenvolvimento" />}
              {project.process.length === 0 && <Pending what="Imagens de processo (rascunhos, referências, versões)" />}
            </Section>
          )}
        </div>

        <section className="pieces" aria-labelledby="pieces-title">
          <h2 id="pieces-title" className="section-title">
            <span className="section-title__num">{num()}</span> Peças finais
          </h2>
          <div className={`pieces__grid pieces__grid--${project.pieces.length === 1 ? 'single' : 'multi'}`}>
            {project.pieces.map(renderPiece)}
          </div>
        </section>

        {project.process.length > 0 && (
          <section className="pieces" aria-labelledby="process-title">
            <h2 id="process-title" className="section-title">
              <span className="section-title__num">{num()}</span> Processo
            </h2>
            {project.processText && <p className="pieces__text">{project.processText}</p>}
            <div className="pieces__grid pieces__grid--multi">{project.process.map(renderPiece)}</div>
          </section>
        )}

        <div className="project__meta">
          {show(project.tools) && (
          <Section num={num()} title="Ferramentas">
            {project.tools ? (
              <ul className="chips">
                {project.tools.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending what="Ferramentas utilizadas" />
            )}
          </Section>
          )}
          <Section num={num()} title="Créditos e classificação">
            <p>
              <strong>{project.classification}</strong>
              {project.year ? ` · ${project.year}` : ''}
            </p>
            {project.credits ? <p>{project.credits}</p> : <Pending what="Créditos: equipe e sua função no projeto" />}
          </Section>
        </div>

        {extras.length > 0 && (
          <section className="pieces pieces--extras" aria-labelledby="extras-title">
            <h2 id="extras-title" className="pieces__extras-title">
              Mais da campanha
            </h2>
            <div className="pieces__grid pieces__grid--multi">{extras.map(renderPiece)}</div>
          </section>
        )}

        <nav className="project__pager" aria-label="Outros projetos">
          <Link to={`/projetos/${prev.slug}`} className="pager pager--prev">
            <span className="pager__dir">Anterior</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to={`/projetos/${next.slug}`} className="pager pager--next">
            <span className="pager__dir">
              Próximo <IconChevronRight size={16} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </div>

      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </article>
  )
}

function Section({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section className="block">
      <h2 className="section-title">
        <span className="section-title__num">{num}</span> {title}
      </h2>
      <div className="block__content">{children}</div>
    </section>
  )
}
