import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { DecorStar } from './DecorStar'
import { IconBall, IconChevronRight, IconMusic, IconPalette, IconSpark, IconUser } from './Icons'
import { MiiAvatar } from './MiiAvatar'

const interestIcon = {
  criacao: IconSpark,
  musica: IconMusic,
  futebol: IconBall,
  arte: IconPalette,
} as const

export function ProfileHero() {
  const { hero } = profile
  return (
    <section className="panel hero" aria-labelledby="hero-title">
      <div className="hero__avatar">
        <div className="avatar-frame">
          <MiiAvatar className="avatar-frame__img" />
        </div>
        <Link to="/sobre" className="hero__avatar-badge" aria-label="Ver perfil completo">
          <IconUser size={18} />
        </Link>
      </div>

      <div className="hero__body">
        <p className="eyebrow">{profile.fullName} · Portfólio 2026</p>
        <h1 id="hero-title" className="hero__title">
          {hero.title}
        </h1>
        <p className="hero__subtitle">{hero.subtitle}</p>
        <p className="hero__desc">{hero.description}</p>

        <ul className="chips" aria-label="Interesses">
          {hero.interests.map(({ id, label }) => {
            const Icon = interestIcon[id]
            return (
              <li key={id} className="chip">
                <Icon size={18} />
                {label}
              </li>
            )
          })}
        </ul>

        <Link to="/sobre" className="btn btn--pill">
          <IconUser size={20} />
          <span>Sobre mim</span>
          <IconChevronRight size={18} />
        </Link>
      </div>

      <DecorStar />
    </section>
  )
}
