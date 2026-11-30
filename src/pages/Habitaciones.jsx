import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Habitaciones.css';

const habitaciones = [
  {
    id: 'la-tranquila',
    nombre: 'Habitación 1: La tranquila',
    subtitulo: 'Un espacio sereno para descansar y bajar el ritmo.',
    ficha: [
      'Capacidad: hasta 2 personas',
      'Camas: 2 camas de una plaza',
      'Climatización: aire acondicionado',
      'Ventana: Vista al jardín',
      'Modalidad: posibilidad de alquiler privado',
    ],
    fotos: [
      {
        src: '/Imagenes/1000341230.jpg',
        alt: 'Habitación 1: La tranquila - dos camas de una plaza, mesas de luz y aire acondicionado',
      },
      {
        src: '/Imagenes/1000380118.jpg',
        alt: 'Habitación 1: La tranquila - vista del cuarto con camas individuales y aire acondicionado',
      },
    ],
    textoBoton: 'Consultar por La tranquila',
  },
  {
    id: 'arte-pop',
    nombre: 'Habitación 2: Arte pop',
    subtitulo: 'Color, carácter y detalles artísticos con la calidez del hostel.',
    ficha: [
      'Capacidad: 5 a 6 personas',
      'Camas: 3 camas simples y 1 cucheta',
      'Climatización: aire acondicionado ',
      'Ventana: vista al patio',
      'Modalidad: habitación compartida ',
    ],
    fotos: [
      {
        src: '/Imagenes/1000419208.jpg',
        alt: 'Habitación 2: Arte pop - camas individuales, aire acondicionado y cuadros artísticos',
      },
      {
        src: '/Imagenes/1000419210.jpg',
        alt: 'Habitación 2: Arte pop - cama cucheta, ventilador de pie y vista hacia el interior',
      },
      {
        src: '/Imagenes/1000380121.jpg',
        alt: 'Habitación 2: Arte pop - distribución de camas, ventana y aire acondicionado',
      },
    ],
    textoBoton: 'Consultar por Arte pop',
  },
];

const espaciosComunes = [
  { nombre: 'Cocina-comedor', icono: 'fa-solid fa-utensils' },
  { nombre: 'Estar', icono: 'fa-solid fa-couch' },
  { nombre: 'Galería', icono: 'fa-solid fa-door-open' },
  { nombre: 'Patio', icono: 'fa-solid fa-sun' },
  { nombre: 'Baño', icono: 'fa-solid fa-bath' },
  { nombre: 'Wi-Fi gratis', icono: 'fa-solid fa-wifi' },
];

const paquetesEstadia = [
  {
    titulo: 'Paseos en kayak',
    descripcion: 'Armá tu estadía combinando alojamiento con salidas en kayak para disfrutar del río.',
  },
  {
    titulo: 'Guías de pesca',
    descripcion: 'Consultá por paquetes de estadía con salida de pesca acompañada por guías.',
  },
];

export function Habitaciones() {
  const [indiceFotoActiva, setIndiceFotoActiva] = useState({
    'la-tranquila': 0,
    'arte-pop': 0,
  });
  const [fotoAmpliada, setFotoAmpliada] = useState(null);

  const seleccionarFoto = (habitacionId, indice) => {
    setIndiceFotoActiva((prev) => ({
      ...prev,
      [habitacionId]: indice,
    }));
  };

  return (
    <section className="habitaciones">
      <div className="habitaciones-contenedor">
        <header className="habitaciones-header">
          <h1 className="habitaciones-titulo">Habitaciones</h1>
          
        </header>

        <div className="habitaciones-lista">
          {habitaciones.map((hab, idx) => {
            const indiceActual = indiceFotoActiva[hab.id] ?? 0;
            const fotoPrincipal = hab.fotos[indiceActual] || hab.fotos[0];

            return (
              <article
                key={hab.id}
                className={`habitacion-card ${
                  idx % 2 === 1 ? 'habitacion-card--invertida' : ''
                }`}
              >
                <div className="habitacion-galeria">
                  {fotoPrincipal && (
                    <div
                      className="habitacion-foto-principal-wrap"
                      onClick={() => setFotoAmpliada(fotoPrincipal)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFotoAmpliada(fotoPrincipal);
                        }
                      }}
                      aria-label={`Ampliar foto: ${fotoPrincipal.alt}`}
                    >
                      <img
                        src={fotoPrincipal.src}
                        alt={fotoPrincipal.alt}
                        className="habitacion-foto-principal"
                      />
                    </div>
                  )}

                  {hab.fotos.length > 1 && (
                    <div
                      className="habitacion-miniaturas"
                      aria-label={`Fotos de ${hab.nombre}`}
                    >
                      {hab.fotos.map((foto, fotoIdx) => (
                        <button
                          key={`${foto.src}-${fotoIdx}`}
                          type="button"
                          onClick={() => seleccionarFoto(hab.id, fotoIdx)}
                          className={`habitacion-miniatura-btn ${
                            fotoIdx === indiceActual ? 'is-activa' : ''
                          }`}
                          aria-label={`Ver ${foto.alt}`}
                        >
                          <img
                            src={foto.src}
                            alt={foto.alt}
                            className="habitacion-miniatura-img"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="habitacion-info">
                  <h2 className="habitacion-nombre">{hab.nombre}</h2>
                  <p className="habitacion-descripcion">{hab.subtitulo}</p>

                  <ul className="habitacion-ficha">
                    {hab.ficha.map((dato) => (
                      <li key={dato} className="habitacion-ficha-item">
                        {dato}
                      </li>
                    ))}
                  </ul>

                  <div className="habitacion-acciones">
                    <Link
                      to="/contacto"
                      state={{ habitacion: hab.nombre }}
                      className="inicio-btn-reservar"
                    >
                      {hab.textoBoton}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="espacios-comunes" aria-label="Espacios en común">
          <h2 className="espacios-comunes-titulo">Espacios en común</h2>
          <ul className="espacios-comunes-lista">
            {espaciosComunes.map((espacio) => (
              <li key={espacio.nombre} className="espacios-comunes-item">
                <i
                  className={`${espacio.icono} espacio-comun-icono`}
                  aria-hidden="true"
                />
                <span>{espacio.nombre}</span>
              </li>
            ))}
          </ul>
        </aside>

        <section className="paquetes-estadia" aria-label="Paquetes con la estadía">
          <h2 className="paquetes-titulo">Paquetes con la estadía</h2>
          <p className="paquetes-subtitulo">
            Consultá por propuestas combinadas de alojamiento y actividades en el río.
          </p>
          <div className="paquetes-lista">
            {paquetesEstadia.map((paquete) => (
              <article key={paquete.titulo} className="paquete-card">
                <h3 className="paquete-card-titulo">{paquete.titulo}</h3>
                <p className="paquete-card-descripcion">{paquete.descripcion}</p>
              </article>
            ))}
          </div>
          <div className="paquetes-acciones">
            <Link
              to="/contacto"
              state={{ paquete: 'Estadía con kayak o pesca' }}
              className="inicio-btn-reservar"
            >
              Consultar por paquetes
            </Link>
          </div>
        </section>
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