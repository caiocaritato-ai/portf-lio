import { Link } from 'react-router-dom'
import { IconDoc, IconDownload, IconExternal } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { Pending } from '../components/Pending'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

export function Resume() {
  const pdf = profile.resumePdf
  return (
    <div className="page">
      <section className="panel">
        <PageHeader icon={<IconDoc size={30} />} title="Currículo" subtitle={`${profile.fullName} · Publicidade e Propaganda · ${profile.contact.location}`}>
          {pdf ? (
            <div className="btn-row">
              <a className="btn" href={pdf} target="_blank" rel="noreferrer">
                <IconExternal size={18} /> Visualizar PDF
              </a>
              <a className="btn btn--primary" href={pdf} download>
                <IconDownload size={18} /> Baixar PDF
              </a>
            </div>
          ) : (
            <button type="button" className="btn btn--primary" disabled title="Adicione o arquivo em /public/curriculo.pdf">
              <IconDownload size={18} /> PDF em breve
            </button>
          )}
        </PageHeader>
        {!pdf && <Pending what="Arquivo do currículo: salve em /public/curriculo.pdf e preencha resumePdf" where="src/data/profile.ts" />}

        <div className="resume">
          <div className="resume__col">
            <ResumeBlock title="Formação">
              {profile.education.map((e) => (
                <div key={e.course} className="resume__item">
                  <strong>{e.course}</strong>
                  <span>{e.institution}</span>
                  {e.period ? <span className="muted">{e.period}</span> : <Pending what="Previsão de conclusão do curso" where="src/data/profile.ts" />}
                </div>
              ))}
            </ResumeBlock>

            <ResumeBlock title="Ferramentas">
              <ul className="list-plain">
                {profile.tools.map((t) => (
                  <li key={t.name}>
                    <strong>{t.name}</strong> — {t.level}
                  </li>
                ))}
              </ul>
            </ResumeBlock>

            <ResumeBlock title="Idiomas">
              <ul className="list-plain">
                {profile.languages.map((l) => (
                  <li key={l.name}>
                    <strong>{l.name}</strong> — {l.level}
                  </li>
                ))}
              </ul>
            </ResumeBlock>

            <ResumeBlock title="Habilidades">
              <ul className="chips">
                {profile.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </ResumeBlock>
          </div>

          <div className="resume__col">
            <ResumeBlock title="Experiência e atividades">
              {profile.experience.length ? (
                profile.experience.map((x) => (
                  <div key={x.role + x.company} className="resume__item">
                    <strong>{x.role}</strong>
                    <span>{x.company}</span>
                    {x.period && <span className="muted">{x.period}</span>}
                    {x.description && <p>{x.description}</p>}
                  </div>
                ))
              ) : (
                <Pending what="Experiências e atividades" where="src/data/profile.ts" />
              )}
            </ResumeBlock>

            <ResumeBlock title="Projetos relevantes">
              <ul className="resume__projects">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/projetos/${p.slug}`}>
                      <img src={p.cover} alt="" style={{ objectPosition: p.coverPosition ?? 'center' }} loading="lazy" />
                      <span>
                        <strong>{p.title}</strong>
                        <span className="muted">
                          {p.label} · {p.classification}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </ResumeBlock>
          </div>
        </div>
      </section>
    </div>
  )
}

function ResumeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card-soft resume__block">
      <h2 className="mini-title">{title}</h2>
      {children}
    </section>
  )
}
