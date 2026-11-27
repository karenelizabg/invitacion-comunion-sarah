import { Section, Button } from './ui';
import { locationTime } from '../utils/dates';

/* Íconos de línea para cada lugar (dibujo propio). */
function VenueIcon({ type }) {
  const common = {
    className: 'venue-item__icon',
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

/* Marco floral de la portada, usado como máscara (el color sale de CSS). */
const frameStyle = {
  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
  maskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
};

/* Separador entre misa y fiesta: dos filetes con un rombo al centro. */
function Divider() {
  return (
    <svg className="venue-card__divider" viewBox="0 0 120 12" aria-hidden="true" focusable="false">
      <path d="M8 6H50M70 6H112" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M60 1.5 64.5 6 60 10.5 55.5 6Z" fill="currentColor" />
      <circle cx="47" cy="6" r="1.4" fill="currentColor" />
      <circle cx="73" cy="6" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Lugares en una sola tarjeta ovalada larga (arriba y abajo redondos), lila con
 * textura de papel y el marco floral de la portada arriba y en espejo abajo.
 * Cada lugar lleva ícono, hora, nombre del momento, lugar y botón a Maps.
 */
export default function Location({ config, laceTop, laceBottom }) {
  const { event, locations } = config;
  const { location: copy } = config.content;

  return (
    <Section id="ubicacion" tone="ivory" className="venues" laceTop={laceTop} laceBottom={laceBottom} labelledBy="location-title">
      <div className="venue-card">
        <div className="venue-card__frame" style={frameStyle} aria-hidden="true" />
        <h2 id="location-title" className="venue-card__title">
          {copy.title}
        </h2>
        {locations.map((place, i) => (
          <div className="venue-item" key={place.id}>
            {i > 0 && <Divider />}
            <VenueIcon type={place.id === 'celebracion' ? 'fiesta' : 'misa'} />
            <p className="venue-item__time">{locationTime(event, place)}</p>
            <p className="venue-item__label">{place.label}</p>
            <p className="venue-item__name">{place.name}</p>
            {place.address && <p className="venue-item__address">{place.address}</p>}
            <Button variant="olive" href={place.mapsUrl} aria-label={`${copy.button}: ${place.name}`}>
              {copy.button}
            </Button>
          </div>
        ))}
        <div className="venue-card__frame venue-card__frame--bottom" style={frameStyle} aria-hidden="true" />
      </div>
    </Section>
  );
}
