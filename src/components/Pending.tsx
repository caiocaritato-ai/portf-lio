import { SHOW_PENDING_HINTS } from '../data/config'

/** Marca um campo que ainda precisa de conteúdo. Some quando SHOW_PENDING_HINTS = false. */
export function Pending({ what, where = 'src/data/projects.ts' }: { what: string; where?: string }) {
  if (!SHOW_PENDING_HINTS) return null
  return (
    <div className="pending" role="note">
      <span className="pending__tag">A preencher</span>
      <span>
        {what} — edite em <code>{where}</code>
      </span>
    </div>
  )
}
