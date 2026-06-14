import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-section not-found-section">
      <div className="container text-center py-5">
        <h1>404</h1>
        <p className="lead">No encontramos la página que buscas.</p>
        <Link to="/" className="btn btn-primary btn-lg mt-3">
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}
