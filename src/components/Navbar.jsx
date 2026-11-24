import { NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <header>
      <nav aria-label="Navegación principal">
        <NavLink to="/">Río y Fuego</NavLink>
        <NavLink to="/explorar">Explorar</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
    </header>
  );
}