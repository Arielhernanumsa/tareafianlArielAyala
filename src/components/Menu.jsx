import { NavLink } from 'react-router-dom'

export default function Menu() {
  const links = [
    { to: '/', texto: 'Inicio' },
    { to: '/carrusel', texto: 'Carrusel' },
    { to: '/galeria', texto: 'Galería' },
    { to: '/deseos', texto: 'Lista de deseos' },
    { to: '/cuenta', texto: 'Cuenta regresiva' },
  ]
  return (
    <nav className="menu">
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end className={({ isActive }) => (isActive ? 'activo' : '')}>
          {l.texto}
        </NavLink>
      ))}
    </nav>
  )
}
