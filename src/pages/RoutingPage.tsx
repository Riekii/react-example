import { Link, Outlet, useParams, useSearchParams } from 'react-router-dom'

export function RoutingPage() {
  return (
    <section className="stack">
      <article className="card">
        <h2>React Router DOM</h2>
        <p>
          Incluye rutas anidadas, guardas por rol y lectura de query params.
          Prueba los enlaces de abajo.
        </p>
        <div className="inline-links">
          <Link to=".">Inicio routing</Link>
          <Link to="perfil/21?tab=activity">Ruta con params + query</Link>
          <Link to="admin">Ruta protegida</Link>
        </div>
      </article>
      <Outlet />
    </section>
  )
}

export function RoutingIndex() {
  return (
    <article className="card">
      <h3>Ruta hija por defecto</h3>
      <p>Esta vista es el index route dentro de /routing.</p>
    </article>
  )
}

export function ProfileByParam() {
  const { userId } = useParams()
  const [searchParams] = useSearchParams()

  return (
    <article className="card">
      <h3>Params + Query Params</h3>
      <p>UserId desde URL: {userId}</p>
      <p>Tab desde query param: {searchParams.get('tab') ?? 'overview'}</p>
    </article>
  )
}

export function AdminRoute() {
  return (
    <article className="card success-card">
      <h3>Guard exitoso</h3>
      <p>Solo usuarios con rol admin pueden ver esta pantalla.</p>
    </article>
  )
}
