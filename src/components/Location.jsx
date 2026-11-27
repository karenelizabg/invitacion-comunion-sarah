import { Section, Button } from './ui';
import { locationTime } from '../utils/dates';

/* Marco floral de la portada, usado como máscara (el color sale de CSS). */
const frameStyle = {
  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
  maskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
};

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
        {locations.map((place) => (
          <div className="venue-item" key={place.id}>
            <p className="venue-item__label">{place.label}</p>
            <p className="venue-item__name">{place.name}</p>
            {place.address && <p className="venue-item__address">{place.address}</p>}
            <p className="venue-item__time">{locationTime(event, place)}</p>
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
