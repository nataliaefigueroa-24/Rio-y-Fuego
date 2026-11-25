import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm">
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        <NavLink to="/" end className="navbar-brand d-flex align-items-center gap-2">
          <img src="/Imagenes/LIMPIO LOGO.png" alt="Logo Río y Fuego Hostel" />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarRioYFuego"
          aria-controls="navbarRioYFuego"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarRioYFuego">
          <ul className="navbar-nav gap-2 gap-lg-4 text-center text-lg-start mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/nosotros"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Nosotros
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/habitaciones"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Habitaciones
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contacto"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Contacto
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}