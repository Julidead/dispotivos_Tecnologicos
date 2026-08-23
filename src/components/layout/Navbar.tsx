import { NavLink } from 'react-router-dom'

function navClassName({ isActive }: { isActive: boolean }): string {
  return `nav-link${isActive ? ' active' : ''}`
}

export function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Dispositivos inteligentes
        </NavLink>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className={navClassName} to="/" end>
              Catálogo
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className={navClassName} to="/admin">
              Admin
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}
