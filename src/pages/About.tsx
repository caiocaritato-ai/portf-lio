import { Link } from 'react-router-dom'
import { IconDoc, IconInstagram, IconLinkedIn, IconMail, IconUser } from '../components/Icons'
import { MiiAvatar } from '../components/MiiAvatar'
import { PageHeader } from '../components/PageHeader'
import { Pending } from '../components/Pending'
import { profile } from '../data/profile'

export function About() {
  const { about, contact } = profile
  return (
    <div className="page">
      <section className="panel">
        <PageHeader icon={<IconUser size={30} />} title="Sobre mim" subtitle="Perfil do usuário" />

        <div className="about">
          <div className="about__photo">
            <img src={profile.photo} alt={`Foto de ${profile.fullName}`} />
            <div className="about__mini-avatar" title="Avatar do sistema">
              <MiiAvatar />
            </div>
          </div>

          <div className="about__text">
            <p className="eyebrow">Publicidade e Propaganda · ESPM Rio</p>
            <h2 className="about__name">{profile.fullName}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="about__p">
                {p}
              </p>
            ))}

            <div className="about__cols">
              <div className="card-soft">
                <h3 className="mini-title">Interesses profissionais</h3>
                <ul className="chips">
                  {about.professionalInterests.map((t) => (
                    <li key={t} className="chip chip--blue">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-soft">
                <h3 className="mini-title">Fora da tela</h3>
                <ul className="chips">
                  {about.interests.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about__cols">
              <div className="card-soft">
                <h3 className="mini-title">Ferramentas</h3>
                <ul className="meters">
                  {profile.tools.map((t) => (
                    <li key={t.name}>
                      <span className="meters__name">{t.name}</span>
                      <span className="meters__bar" aria-hidden="true">
                        {[1, 2, 3, 4].map((n) => (
                          <i key={n} className={n <= t.value ? 'on' : ''} />
                        ))}
                      </span>
                      <span className="meters__level">{t.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-soft">
                <h3 className="mini-title">Formação e idiomas</h3>
                <ul className="list-plain">
                  {profile.education.map((e) => (
                    <li key={e.course}>
                      <strong>{e.course}</strong> — {e.institution}
                      {e.period && <span className="muted"> · {e.period}</span>}
                    </li>
                  ))}
                  {profile.languages.map((l) => (
                    <li key={l.name}>
                      <strong>{l.name}</strong> — {l.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about__links">
              <a className="btn btn--primary" href={`mailto:${contact.email}`}>
                <IconMail size={20} /> E-mail
              </a>
              {contact.linkedin ? (
                <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">
                  <IconLinkedIn size={20} /> LinkedIn
                </a>
              ) : null}
              <a className="btn" href={contact.instagram} target="_blank" rel="noreferrer">
                <IconInstagram size={20} /> {contact.instagramLabel}
              </a>
              <Link className="btn" to="/curriculo">
                <IconDoc size={20} /> Currículo
              </Link>
            </div>
            {!contact.linkedin && <Pending what="Link do LinkedIn" where="src/data/profile.ts" />}
          </div>
        </div>
      </section>
    </div>
  )
}
