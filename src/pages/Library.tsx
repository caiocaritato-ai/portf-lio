import { useState } from 'react'
import { IconFolder } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/ProjectCard'
import { categories, projects, type Category } from '../data/projects'

type Filter = 'Todos' | Category

export function Library() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const list = filter === 'Todos' ? projects : projects.filter((p) => p.category === filter)
  const count = (c: Category) => projects.filter((p) => p.category === c).length

  return (
    <div className="page">
      <section className="panel">
        <PageHeader icon={<IconFolder size={30} />} title="Biblioteca" subtitle={`${projects.length} projetos · trabalhos acadêmicos e projetos autorais`} />

        <div className="filters" role="tablist" aria-label="Filtrar por categoria">
          {(['Todos', ...categories] as Filter[]).map((f) => {
            const n = f === 'Todos' ? projects.length : count(f)
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`filter${filter === f ? ' is-on' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="filter__n">{n}</span>
              </button>
            )
          })}
        </div>

        {list.length ? (
          <div className="library-grid" key={filter}>
            {list.map((p) => (
              <ProjectCard key={p.slug} project={p} variant="library" />
            ))}
          </div>
        ) : (
          <div className="empty-slot">
            <span className="empty-slot__icon">
              <IconFolder size={34} />
            </span>
            <strong>Nenhum projeto nesta categoria por enquanto.</strong>
            <span>Este espaço está reservado para os próximos trabalhos.</span>
          </div>
        )}
      </section>
    </div>
  )
}
