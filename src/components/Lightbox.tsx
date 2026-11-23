import { useEffect } from 'react'
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons'
import { Modal } from './Modal'

export interface LightboxItem {
  src: string
  caption: string
  meta?: string
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndex((index! + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index! - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onIndex])

  return (
    <Modal open={open} onClose={onClose} label="Visualização ampliada" className="lightbox">
      {item && (
        <>
          <button type="button" className="round-btn lightbox__close" onClick={onClose} aria-label="Fechar">
            <IconClose size={20} />
          </button>
          <figure className="lightbox__figure">
            <img src={item.src} alt={item.caption} />
            <figcaption>
              <strong>{item.caption}</strong>
              {item.meta && <span>{item.meta}</span>}
              <span className="lightbox__count">
                {index! + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
          {items.length > 1 && (
            <>
              <button type="button" className="round-btn lightbox__nav lightbox__nav--prev" onClick={() => onIndex((index! - 1 + items.length) % items.length)} aria-label="Imagem anterior">
                <IconChevronLeft size={24} />
              </button>
              <button type="button" className="round-btn lightbox__nav lightbox__nav--next" onClick={() => onIndex((index! + 1) % items.length)} aria-label="Próxima imagem">
                <IconChevronRight size={24} />
              </button>
            </>
          )}
        </>
      )}
    </Modal>
  )
}
