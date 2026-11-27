import { Section, Button } from './ui';
import { locationTime } from '../utils/dates';

/* Íconos de línea para cada lugar (dibujo propio). */
function VenueIcon({ type }) {
  const common = {
    className: 'venue__icon',
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
  };
  if (type === 'fiesta') {
    // Pastel de dos pisos con una vela.
    return (
      <svg {...common}>
        <path d="M32 6c-2 3-2 5 0 7 2-2 2-4 0-7Z" />
        <path d="M32 13v7" />
        <rect x="21" y="20" width="22" height="12" rx="2" />
        <path d="M21 25c3 2 5 2 7.3 0s5 2 7.3 0 5-2 7.4 0" />
        <rect x="13" y="32" width="38" height="18" rx="2.5" />
        <path d="M13 38c3.5 2.6 6 2.6 9.5 0s6 2.6 9.5 0 6-2.6 9.5 0 6 2.6 9.5 0" />
        <path d="M8 54h48" />
      </svg>
    );
  }
  // Misa: cáliz con la hostia y rayos.
  return (
    <svg {...common}>
      <circle cx="32" cy="16" r="7" />
      <path d="M32 12.5v7M28.5 16h7" />
      <path d="M32 3v3M21 6l2 2.5M43 6l-2 2.5M18 16h3M43 16h3" />
      <path d="M19 26h26c0 8-5.5 13-13 13s-13-5-13-13Z" />
      <path d="M32 39v10" />
      <path d="M26 44h12" />
      <path d="M22 56c2-4 6-6 10-6s8 2 10 6Z" />
    </svg>
  );
}

/**
 * Lugares (misa y fiesta): fondo lila suave y, encima, una tarjeta lila más
 * fuerte con textura de papel; cada una lleva ícono, nombre, lugar, hora y
 * el botón para abrir la ubicación en Maps.
 */
export default function Location({ config, laceTop, laceBottom }) {
  const { event, locations } = config;
  const { location: copy } = config.content;

  return (
    <Section id="ubicacion" tone="ivory" className="venues" laceTop={laceTop} laceBottom={laceBottom} labelledBy="location-title">
      <h2 id="location-title" className="sr-only">{copy.title}</h2>
      {locations.map((place) => (
        <article className="venue" key={place.id}>
          <VenueIcon type={place.id === 'celebracion' ? 'fiesta' : 'misa'} />
          <p className="venue__label">{place.label}</p>
          <p className="venue__name">{place.name}</p>
          <p className="venue__time">{locationTime(event, place)}</p>
          {place.address && <p className="venue__address">{place.address}</p>}
          <Button variant="olive" href={place.mapsUrl} aria-label={`${copy.button}: ${place.name}`}>
            {copy.button}
          </Button>
        </article>
      ))}
    </Section>
  );
}
