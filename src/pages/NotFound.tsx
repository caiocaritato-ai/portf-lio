import { Link } from 'react-router-dom'
import { IconHome } from '../components/Icons'

export function NotFound() {
  return (
    <div className="page">
      <section className="panel notfound">
        <p className="notfound__code">Erro 404</p>
        <h1>Este aplicativo não foi encontrado.</h1>
        <p>O endereço pode ter mudado ou o projeto foi removido da biblioteca.</p>
        <Link to="/" className="btn btn--primary">
          <IconHome size={20} /> Voltar ao início
        </Link>
      </section>
    </div>
  )
}
