import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { Navbar } from './components/Navbar';
import { Inicio } from './pages/Inicio';
import { Nosotros } from './pages/Nosotros';
import { Habitaciones } from './pages/Habitaciones';
import { Contacto } from './pages/Contacto';
import { Footer } from './components/Footer';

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

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;