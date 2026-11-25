import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { Navbar } from './components/Navbar';
import { Inicio } from './pages/Inicio';
import { Nosotros } from './pages/Nosotros';
import { Habitaciones } from './pages/Habitaciones';
import { Contacto } from './pages/Contacto';

export function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 w-100">
        <Navbar />

        <div className="flex-grow-1 w-100">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/habitaciones" element={<Habitaciones />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </div>

        <footer className="bg-dark text-white text-center py-4 w-100">
          <div className="container-fluid px-3 px-md-4 px-lg-5">
            <p className="mb-1 fw-bold">Hostel Río y Fuego - Lo de Maury</p>
            <p className="mb-0 text-muted small">© 2026 Todos los derechos reservados.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;