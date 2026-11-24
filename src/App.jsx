import React from 'react';
import './App.css';
import { Navbar } from './components/Navbar';


function App() {
  return (
    <div>
      {/* 1. Menú de Navegación */}
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow-sm">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#inicio">
            <img src="../Imagenes/LIMPIO LOGO.png" alt="Logo nav" />        
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto fw-semibold">
              <li className="nav-item">
                <a className="nav-link active" href="#inicio">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#nosotros">Nosotros</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#habitaciones">Habitaciones</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#servicios">Servicios</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. Presentación (Hero) */}
      <header id="inicio" className="hero-section text-center">
        <div className="container">
          <h1 className="display-3 fw-bold mb-3">Hostel Río y Fuego</h1>
          <p className="fs-4 fst-italic text-warning mb-4">Lo de Maury</p>
          <p className="lead fs-3 mb-4">"Buena vibra, naturaleza, historias, amigos"</p>
          <a href="#contacto" className="btn btn-fuego btn-lg rounded-pill px-5 py-3 shadow">
            ¡Consultar Disponibilidad!
          </a>
        </div>
      </header>

      {/* 3. Nosotros */}
      <section id="nosotros" className="py-5">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-md-5 text-center">
              <img
                src="/Imagenes/LOGO MUCHA INFO.png"
                alt="Ilustración Hostel Río y Fuego"
                className="img-fluid rounded-circle shadow-lg"
                style={{ maxWidth: '320px' }}
              />
            </div>
            <div className="col-md-7">
              <h2 className="fw-bold mb-3">Bienvenidos a Lo de Maury</h2>
              <p className="fs-5 text-muted">
                En <strong>Río y Fuego</strong> te ofrecemos una experiencia única rodeada de naturaleza, hospitalidad y fogones bajo las estrellas. Un espacio pensado para compartir historias, hacer nuevos amigos y recargar energías.
              </p>
              <div className="d-flex gap-3 mt-4">
                <span className="badge bg-secondary p-2 fs-6">
                  <i className="bi bi-tree-fill me-1"></i> Naturaleza
                </span>
                <span className="badge bg-secondary p-2 fs-6">
                  <i className="bi bi-fire me-1"></i> Fogón
                </span>
                <span className="badge bg-secondary p-2 fs-6">
                  <i className="bi bi-people-fill me-1"></i> Buena Vibra
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Habitaciones */}
      <section id="habitaciones" className="bg-white py-5">
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-5">Nuestras Habitaciones</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Dormitorio Compartido</h5>
                  <p className="card-text text-muted">
                    Ideal para viajeros que buscan comodidad y compartir experiencias. Incluye casilleros y buena iluminación.
                  </p>
                  <a href="#contacto" className="btn btn-outline-dark w-100 mt-3">Consultar precio</a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Habitación Privada Doble</h5>
                  <p className="card-text text-muted">
                    Privacidad y descanso asegurado para parejas o amigos. Cama confortable y ambiente cálido.
                  </p>
                  <a href="#contacto" className="btn btn-outline-dark w-100 mt-3">Consultar precio</a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-bold">Habitación Familiar</h5>
                  <p className="card-text text-muted">
                    Espacio amplio para grupos o familias que desean disfrutar juntos con total comodidad.
                  </p>
                  <a href="#contacto" className="btn btn-outline-dark w-100 mt-3">Consultar precio</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Servicios */}
      <section id="servicios" className="py-5">
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-5">Servicios & Instalaciones</h2>
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <div className="p-4 bg-white rounded shadow-sm">
                <i className="bi bi-wifi fs-1 text-warning"></i>
                <h5 className="mt-2 fw-bold fs-6">Wi-Fi</h5>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-4 bg-white rounded shadow-sm">
                <i className="bi bi-fire fs-1 text-danger"></i>
                <h5 className="mt-2 fw-bold fs-6">Espacio Fogón / Parrilla</h5>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-4 bg-white rounded shadow-sm">
                <i className="bi bi-cup-hot-fill fs-1 text-success"></i>
                <h5 className="mt-2 fw-bold fs-6">Cocina Equipada</h5>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-4 bg-white rounded shadow-sm">
                <i className="bi bi-tree fs-1 text-primary"></i>
                <h5 className="mt-2 fw-bold fs-6">Jardín y Naturaleza</h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Formulario de Contacto */}
      <section id="contacto" className="bg-white py-5">
        <div className="container py-4">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <h2 className="text-center fw-bold mb-2">Contacto y Reservas</h2>
              <p className="text-center text-muted mb-4">
                Déjanos tu mensaje y Maury te responderá a la brevedad.
              </p>

              <form action="https://formspree.io/f/TU_CODIGO_AQUI" method="POST">
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-bold">Nombre completo</label>
                  <input type="text" name="Nombre" className="form-control" id="nombre" placeholder="Ej: María Gómez" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-bold">Correo electrónico</label>
                  <input type="email" name="Email" className="form-control" id="email" placeholder="ejemplo@correo.com" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="telefono" className="form-label fw-bold">Teléfono / WhatsApp</label>
                  <input type="tel" name="Telefono" className="form-control" id="telefono" placeholder="+54 9 11 ..." />
                </div>

                <div className="mb-3">
                  <label htmlFor="mensaje" className="form-label fw-bold">Consulta / Fechas deseadas</label>
                  <textarea name="Mensaje" className="form-control" id="mensaje" rows="4" placeholder="¿Para cuántas personas y en qué fechas buscas alojarte?" required></textarea>
                </div>

                <button type="submit" className="btn btn-fuego w-100 py-3 rounded-pill shadow-sm">
                  Enviar Consulta
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-1 fw-bold">Hostel Río y Fuego - Lo de Maury</p>
          <p className="mb-0 text-muted small">&copy; 2026 Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;