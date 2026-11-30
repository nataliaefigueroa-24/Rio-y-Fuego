import { useState, useEffect, useRef } from 'react';
import '../styles/Nosotros.css';

const galeriaNosotros = [
  { src: 'public/Imagenes/10002649244.jpg', alt: 'Ambiente interior y comedor del hostel' },
  { src: 'public/Imagenes/1000243629.webp', alt: 'Rincón verde bajo el limonero y banco de madera' },
  {src: 'public/Imagenes/1000392573.jpg', alt: 'detalle punto y puntada'},
  { src: 'public/Imagenes/1000264924.jpg', alt: 'Salón de noche con asador, luces cálidas y asientos de pallets' },
  { src: 'public/Imagenes/1000300157.jpg', alt: 'Galería con platos decorativos y sillones de pallets' },
  { src: 'public/Imagenes/1000300167.jpg', alt: 'Mate, termo y tapiz artesanal sobre mesa de madera' },
  { src: 'public/Imagenes/1000326341.jpg', alt: 'Encuentro nocturno en el patio techado' },
  {src: 'public/Imagenes/1000392581.jpg', alt: 'Lilas'},
  {src: 'public/Imagenes/1000392579.jpg', alt: 'Galeria luz tunel'},
  { src: 'public/Imagenes/1000326348.jpg', alt: 'Noche de fuego y porción de pizza al aire libre' },
  { src: 'public/Imagenes/1000331623.jpg', alt: 'Descanso y meditación en el patio al aire libre' },
  { src: 'public/Imagenes/1000336458.jpg', alt: 'Comedor y paso hacia el patio' },
  { src: 'public/Imagenes/1000336460.jpg', alt: 'Sala de estar con vinilos y futón' },
  {src: 'public/Imagenes/1000392577.jpg', alt: 'Limon fresco'},
  {src: 'public/Imagenes/1000392575.jpg', alt: 'Naturaleza viva'},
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
