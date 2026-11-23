import { ProfileHero } from '../components/ProfileHero'
import { ProjectCarousel } from '../components/ProjectCarousel'

export function Home() {
  return (
    <div className="home">
      <ProfileHero />
      <ProjectCarousel />
    </div>
  )
}
