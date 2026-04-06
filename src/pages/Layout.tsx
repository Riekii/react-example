import { NavLink, Outlet } from 'react-router-dom'
import { useAppState, type Role } from '../features/context/AppStateContext'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/routing', label: 'Enrutamiento' },
  { to: '/state', label: 'Estado' },
  { to: '/hooks', label: 'Hooks' },
  { to: '/network', label: 'Datos' },
  { to: '/forms', label: 'Formularios' },
  { to: '/advanced', label: 'Avanzado' },
]

export function Layout() {
  const {
    state: { role },
    dispatch,
  } = useAppState()

  const onRoleChange = (nextRole: Role) => {
    dispatch({ type: 'setRole', payload: nextRole })
  }

  return (
    <div className="app-shell">
      <header>
        <h1>React Entrevista Playground</h1>
        <p>Ejemplos prácticos de temas comunes de entrevista en React.</p>
        <div className="role-row">
          <span>Rol actual: <strong>{role}</strong></span>
          <button onClick={() => onRoleChange('guest')}>Guest</button>
          <button onClick={() => onRoleChange('admin')}>Admin</button>
        </div>
      </header>

      <nav>
        {links.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
