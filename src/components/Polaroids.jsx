import { Section } from './ui';

/**
 * Dos fotos estilo polaroid, inclinadas en direcciones opuestas.
 * Las fotos viven en `config.polaroids.photos` ({ src, alt, caption }).
 * Sin `src` se muestra el marco vacío para que se vea la composición.
 */
export default function Polaroids({ config, laceTop, laceBottom }) {
  // Sin fotos configuradas se muestran dos marcos vacíos para ver la composición.
  const configured = (config.polaroids?.photos ?? []).slice(0, 2);
  const photos = [...configured, {}, {}].slice(0, 2);

  return (
    <Section id="fotos" tone="ivory" laceTop={laceTop} laceBottom={laceBottom} labelledBy={undefined} className="polaroids-section">
      <ul className="polaroids" aria-label={config.polaroids.title || 'Fotos'}>
        {photos.map((photo, i) => (
          <li key={photo.src || i} className={`polaroid polaroid--${i === 0 ? 'left' : 'right'}`}>
            <figure>
              <div className="polaroid__frame">
                {photo.src ? <img src={photo.src} alt={photo.alt || ''} loading="lazy" decoding="async" /> : null}
              </div>
              {photo.caption && <figcaption className="polaroid__caption">{photo.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
