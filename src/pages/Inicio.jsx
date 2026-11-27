import { useState, useEffect } from 'react';
import '../styles/Inicio.css';

const desktopSlides = [
  {
    images: [
      { src: '/Imagenes/1000352087.jpg', alt: 'Entrada Hostel Río y Fuego', pos: 'center 40%' },
      { src: '/Imagenes/1000351004.jpg', alt: 'Patio y hamaca paraguaya', pos: 'center 50%' },
    ],
  },
  {
    images: [
      { src: '/Imagenes/1000326348.jpg', alt: 'Pizza y fogón nocturno', pos: 'center 50%' },
      { src: '/Imagenes/1000326341.jpg', alt: 'Reunión en la galería', pos: 'center 55%' },
    ],
  },
  {
    images: [
      { src: '/Imagenes/1000331623.jpg', alt: 'Relax en el jardín', pos: 'center 55%' },
      { src: '/Imagenes/1000300167.jpg', alt: 'Mate en la galería del hostel', pos: 'center 45%' },
    ],
  },
];

const mobileSlides = [
  { images: [{ src: '/Imagenes/1000352087.jpg', alt: 'Entrada Hostel Río y Fuego', pos: 'center 40%' }] },
  { images: [{ src: '/Imagenes/1000351004.jpg', alt: 'Patio y hamaca paraguaya', pos: 'center 50%' }] },
  { images: [{ src: '/Imagenes/1000326348.jpg', alt: 'Pizza y fogón nocturno', pos: 'center 50%' }] },
  { images: [{ src: '/Imagenes/1000326341.jpg', alt: 'Reunión en la galería', pos: 'center 55%' }] },
  { images: [{ src: '/Imagenes/1000331623.jpg', alt: 'Relax en el jardín', pos: 'center 55%' }] },
  { images: [{ src: '/Imagenes/1000300167.jpg', alt: 'Mate en la galería del hostel', pos: 'center 45%' }] },
];

export function Inicio() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = isMobile ? mobileSlides : desktopSlides;

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile((prev) => {
        if (prev !== mobile) setCurrentIndex(0);
        return mobile;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const handleReservarClick = () => {
    const contactoSection = document.getElementById('contacto');
    if (contactoSection) {
      contactoSection.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.location.hash = '#/contacto';
  };

  return (
    <main className="inicio">
      <section className="inicio-carousel" aria-label="Galería principal del hostel">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`inicio-slide ${index === currentIndex ? 'is-active' : ''}`}
          >
            {slide.images.map((img, imgIdx) => (
              <div
                key={imgIdx}
                className="inicio-slide__panel"
                style={{
                  backgroundImage: `url('${img.src}')`,
                  backgroundPosition: img.pos,
                }}
                role="img"
                aria-label={img.alt}
              />
            ))}
          </div>
        ))}

        <div className="inicio-overlay" />

        <div className="inicio-content">
          <h1 className="inicio-title">Hostel Río y Fuego</h1>
          <p className="inicio-subtitle">Lo de Maury</p>
          <p className="inicio-tagline">
            "Un lugar para compartir historias y buenos momentos"
          </p>
          
          <button
            type="button"
            className="inicio-btn-reservar"
            onClick={handleReservarClick}
          >
            Reservar ahora
          </button>
        </div>
      </section>
    </main>
  );
}