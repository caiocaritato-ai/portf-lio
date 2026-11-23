import { useState, type ReactNode } from 'react'
import { IconBehance, IconCheck, IconCopy, IconExternal, IconInstagram, IconLinkedIn, IconMail, IconPhone } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { SHOW_PENDING_HINTS } from '../data/config'
import { profile } from '../data/profile'

export function Contact() {
  const { contact } = profile
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <div className="page">
      <section className="panel">
        <PageHeader icon={<IconMail size={30} />} title="Contato" subtitle={`Estou aberto a conversas sobre estágio e projetos · ${contact.location}`} />

        <div className="contact">
          <div className="contact__main">
            <span className="contact__big-icon">
              <IconMail size={40} />
            </span>
            <p className="eyebrow">E-mail</p>
            <a className="contact__email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <div className="btn-row">
              <button type="button" className="btn btn--primary" onClick={copy} aria-live="polite">
                {copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
                {copied ? 'Copiado!' : 'Copiar e-mail'}
              </button>
              <a className="btn" href={`mailto:${contact.email}`}>
                <IconExternal size={18} /> Escrever e-mail
              </a>
            </div>
          </div>

          <ul className="contact__list">
            <Channel icon={<IconLinkedIn size={28} />} name="LinkedIn" label={contact.linkedinLabel} href={contact.linkedin} />
            <Channel icon={<IconInstagram size={28} />} name="Instagram" label={contact.instagramLabel} href={contact.instagram} note="Projetos autorais" />
            <Channel icon={<IconBehance size={28} />} name="Behance" label="Perfil no Behance" href={contact.behance} />
            {(contact.phone || SHOW_PENDING_HINTS) && (
              <Channel
                icon={<IconPhone size={28} />}
                name="WhatsApp"
                label={contact.phone ?? 'Opcional'}
                href={contact.phone ? `https://wa.me/${contact.phone.replace(/\D/g, '')}` : null}
              />
            )}
          </ul>
        </div>
      </section>
    </div>
  )
}

function Channel({ icon, name, label, href, note }: { icon: ReactNode; name: string; label: string; href: string | null; note?: string }) {
  if (!href && !SHOW_PENDING_HINTS) return null
  const inner = (
    <>
      <span className="channel__icon">{icon}</span>
      <span className="channel__text">
        <strong>{name}</strong>
        <span>{href ? label : 'Link a preencher em src/data/profile.ts'}</span>
        {note && href && <span className="muted">{note}</span>}
      </span>
      {href && <IconExternal size={18} className="channel__go" />}
    </>
  )
  return (
    <li>
      {href ? (
        <a className="channel" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {inner}
        </a>
      ) : (
        <div className="channel channel--pending">{inner}</div>
      )}
    </li>
  )
}
