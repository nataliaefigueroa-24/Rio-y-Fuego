import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-nav" aria-label="Navegación del pie de página">
        <Link to="/">Inicio</Link>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/habitaciones">Habitaciones</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
    </footer>
  );
}