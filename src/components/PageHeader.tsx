import type { ReactNode } from 'react'

/** Cabeçalho padrão das telas internas, no formato de "aplicativo aberto". */
export function PageHeader({ icon, title, subtitle, children }: { icon: ReactNode; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="app-head">
      <span className="app-head__icon">{icon}</span>
      <div className="app-head__text">
        <h1 className="app-head__title">{title}</h1>
        {subtitle && <p className="app-head__sub">{subtitle}</p>}
      </div>
      {children && <div className="app-head__extra">{children}</div>}
    </div>
  )
}
