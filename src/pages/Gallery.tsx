import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconGallery, IconPlus } from '../components/Icons'
import { Lightbox } from '../components/Lightbox'
import { PageHeader } from '../components/PageHeader'
import { SHOW_PENDING_HINTS } from '../data/config'
import { projects, type GalleryTag } from '../data/projects'

/**
 * A Galeria mostra as PEÇAS soltas (não os projetos): cada imagem de
 * todos os projetos, filtrável por tipo. Imagens que não pertencem a
 * nenhum projeto (estudos, fotos, testes) entram em `extras` abaixo.
 */
const extras: { src: string; caption: string; tags: GalleryTag[]; shape: 'wide' | 'tall' | 'square' }[] = [
  // { src: '/images/gallery/estudo-01.webp', caption: 'Estudo de tipografia', tags: ['Composição'], shape: 'square' },
]

const TAGS: ('Tudo' | GalleryTag)[] = ['Tudo', 'Peças publicitárias', 'Manipulação', 'Composição', 'Estudo de cor', 'Mockups']

export function Gallery() {
  const [tag, setTag] = useState<(typeof TAGS)[number]>('Tudo')
  const [open, setOpen] = useState<number | null>(null)

  const all = useMemo(
    () => [
      // vídeos ficam de fora da Galeria: ela mostra imagens, e o vídeo toca na página do projeto
      ...projects.flatMap((p) => p.pieces.filter((pc) => !pc.video).map((pc) => ({ ...pc, project: p.title, slug: p.slug as string | null }))),
      ...extras.map((e) => ({ ...e, project: 'Estudo', slug: null })),
    ],
    [],
  )
  const items = tag === 'Tudo' ? all : all.filter((i) => i.tags?.includes(tag))

  return (
    <div className="page">
      <section className="panel">
        <PageHeader icon={<IconGallery size={30} />} title="Galeria" subtitle="Todas as peças, soltas — sem o contexto do projeto." />

        <div className="filters" role="tablist" aria-label="Filtrar peças">
          {TAGS.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tag === t} className={`filter${tag === t ? ' is-on' : ''}`} onClick={() => setTag(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="masonry" key={tag}>
          {items.map((it, i) => (
            <figure key={it.src + i} className={`masonry__item masonry__item--${it.shape}`}>
              <button type="button" className="masonry__btn" onClick={() => setOpen(i)} aria-label={`Ampliar: ${it.caption}`}>
                <img src={it.src} alt={it.caption} loading="lazy" decoding="async" />
              </button>
              <figcaption>
                <span>{it.caption}</span>
                {it.slug ? <Link to={`/projetos/${it.slug}`}>{it.project}</Link> : <span className="muted">{it.project}</span>}
              </figcaption>
            </figure>
          ))}
          {SHOW_PENDING_HINTS && tag === 'Tudo' && (
            <div className="masonry__item masonry__item--square empty-slot empty-slot--tile">
              <span className="empty-slot__icon">
                <IconPlus size={28} />
              </span>
              <strong>Espaço para estudos e experimentos</strong>
              <span>
                Adicione imagens em <code>extras</code>, no arquivo <code>src/pages/Gallery.tsx</code>.
              </span>
            </div>
          )}
        </div>
      </section>

      <Lightbox items={items.map((i) => ({ src: i.src, caption: i.caption, meta: i.project }))} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  )
}
