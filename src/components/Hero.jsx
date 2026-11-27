import { Section } from './ui';

/* Marco floral (public/images/marco.svg) usado como máscara en las esquinas. */
const florStyle = {
  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
  maskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
};

/**
 * Portada: fondo lila con textura y flores en las esquinas, óvalo de doble línea
 * y dentro el título, el nombre, los apellidos y la fecha.
 */
export default function Hero({ config, held }) {
  const { couple, content } = config;
  const { hero } = content;
  const name = hero.name ?? couple.names.join(' ');
  const fullName = [name, hero.surnames].filter(Boolean).join(' ');

  return (
    <Section id="portada" tone="ivory" held={held} className="hero hero--lila" labelledBy="hero-title">
      <div className="hero__flor hero__flor--tl" style={florStyle} aria-hidden="true" />
      <div className="hero__flor hero__flor--tr" style={florStyle} aria-hidden="true" />
      <div className="hero__flor hero__flor--bl" style={florStyle} aria-hidden="true" />
      <div className="hero__flor hero__flor--br" style={florStyle} aria-hidden="true" />

      <div className="hero__oval">
        <div className="hero__inner">
          {hero.top && <p className="hero__top">{hero.top}</p>}
          <h1 id="hero-title" className="hero__title" aria-label={fullName}>
            <span className="hero__title-script" aria-hidden="true">{hero.eyebrow}</span>
          </h1>
          {hero.subtitle && <p className="hero__sub">{hero.subtitle}</p>}
          <p className="hero__name" aria-hidden="true">{name}</p>
          {hero.surnames && <p className="hero__surnames" aria-hidden="true">{hero.surnames}</p>}
          {hero.date && <p className="hero__date">{hero.date}</p>}
        </div>
      </div>
    </Section>
  );
}
