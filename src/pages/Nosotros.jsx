import { useState, useEffect, useRef } from 'react';
import '../styles/Nosotros.css';

const galeriaNosotros = [
  { src: '/Imagenes/1000352089.jpg', alt: 'Frente y cartel de Río y Fuego Hostel' },
  { src: '/Imagenes/1000352087.jpg', alt: 'Ingreso y patio delantero del hostel' },
  { src: '/Imagenes/1000351004.jpg', alt: 'Patio con árbol y hamaca paraguaya' },
  { src: '/Imagenes/1000336458.jpg', alt: 'Comedor y paso hacia el patio' },
  { src: '/Imagenes/1000336460.jpg', alt: 'Sala de estar con vinilos y futón' },
  { src: '/Imagenes/1000336462.jpg', alt: 'Rincón de lectura y descanso' },
  { src: '/Imagenes/1000336464.jpg', alt: 'Sillón y pared de ladrillo con cartel de charlas' },
  { src: '/Imagenes/1000341230.jpg', alt: 'Habitación con dos camas individuales' },
  { src: '/Imagenes/1000359530.jpg', alt: 'Habitación con cucheta y cama individual' },
  { src: '/Imagenes/1000359532.jpg', alt: 'Vista de la habitación compartida' },
];

export function Nosotros() {
  const totalFotos = galeriaNosotros.length;
  const [posicion, setPosicion] = useState(0);
  const [animar, setAnimar] = useState(true);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);
  const pistaRef = useRef(null);

  useEffect(() => {
    if (fotoAmpliada) return;

    const intervalo = setInterval(() => {
      setAnimar(true);
      setPosicion((prev) => prev + 1);
    }, 3200);

    return () => clearInterval(intervalo);
  }, [fotoAmpliada]);

  useEffect(() => {
    if (!fotoAmpliada) return;

    const alApretarTecla = (e) => {
      if (e.key === 'Escape') {
        setFotoAmpliada(null);
      }
    };

    window.addEventListener('keydown', alApretarTecla);
    return () => window.removeEventListener('keydown', alApretarTecla);
  }, [fotoAmpliada]);

  const manejarFinTransicion = () => {
    if (posicion >= totalFotos) {
      setAnimar(false);
      setPosicion(posicion % totalFotos);
    } else if (posicion < 0) {
      setAnimar(false);
      setPosicion(((posicion % totalFotos) + totalFotos) % totalFotos);
    }
  };

  useEffect(() => {
    if (!animar) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimar(true);
        });
      });
      return () => cancelAnimationFrame(id);
    }
  }, [animar]);

  const moverAnterior = () => {
    setAnimar(true);
    setPosicion((prev) => (prev <= 0 ? totalFotos - 1 : prev - 1));
  };

  const moverSiguiente = () => {
    setAnimar(true);
    setPosicion((prev) => prev + 1);
  };

  const fotosExtendidas = [...galeriaNosotros, ...galeriaNosotros];
  const porcentajeDesplazamiento = -(posicion * 25);

  return (
    <section className="nosotros">
      <div className="nosotros-contenedor">
        <header className="nosotros-header">
          <h1 className="nosotros-titulo">Nosotros</h1>
          <p className="nosotros-subtitulo">
            Un lugar donde nacen historias, charlas sinceras, mates sin apuro y noches de fuego.
          </p>
        </header>

        <div className="carrusel-tira" aria-label="Galería de fotos de Nosotros">
          <div
            ref={pistaRef}
            className="carrusel-pista"
            onTransitionEnd={manejarFinTransicion}
            style={{
              transform: `translateX(${porcentajeDesplazamiento}%)`,
              transition: animar ? 'transform 0.65s ease' : 'none',
            }}
          >
            {fotosExtendidas.map((foto, idx) => (
              <div
                className="carrusel-item"
                key={`${foto.src}-${idx}`}
                onClick={() => setFotoAmpliada(foto)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFotoAmpliada(foto);
                  }
                }}
                aria-label={`Ampliar foto: ${foto.alt}`}
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  className="carrusel-foto"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="carrusel-flecha carrusel-flecha--prev"
            onClick={(e) => {
              e.stopPropagation();
              moverAnterior();
            }}
            aria-label="Foto anterior"
          >
            ‹
          </button>

          <button
            type="button"
            className="carrusel-flecha carrusel-flecha--next"
            onClick={(e) => {
              e.stopPropagation();
              moverSiguiente();
            }}
            aria-label="Foto siguiente"
          >
            ›
          </button>
        </div>
      </div>

      {fotoAmpliada && (
        <div
          className="lightbox-overlay"
          onClick={() => setFotoAmpliada(null)}
          role="dialog"
          aria-modal="true"
          aria-label={fotoAmpliada.alt}
        >
          <div
            className="lightbox-contenido"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-cerrar"
              onClick={() => setFotoAmpliada(null)}
              aria-label="Cerrar foto ampliada"
            >
              ×
            </button>
            <img
              src={fotoAmpliada.src}
              alt={fotoAmpliada.alt}
              className="lightbox-imagen"
            />
          </div>
        </div>
      )}
    </section>
  );
}