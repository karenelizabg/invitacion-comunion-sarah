import { Section } from './ui';

/* Icono de la portada (public/images/paloma.svg) usado como máscara: el color sale de CSS. */
const doveStyle = {
  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/paloma.svg)`,
  maskImage: `url(${import.meta.env.BASE_URL}images/paloma.svg)`,
};

export default function Hero({ config, held }) {
  const { couple, content } = config;
  const { hero } = content;
  const name = hero.name ?? couple.names.join(' ');
  const fullName = [name, hero.surnames].filter(Boolean).join(' ');

  return (
    <Section id="portada" tone="ivory" held={held} className="hero hero--lila" labelledBy="hero-title">
      <div className="hero__oval">
        {/* Marco ovalado: relleno lila sólido y doble línea (exterior y un poco más adentro). */}
        <svg className="hero__shape" viewBox="0 0 1080 1550" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <ellipse cx="540" cy="775" rx="520" ry="755" fill="#dcd3e8" stroke="#8e6cb0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <ellipse cx="540" cy="775" rx="496" ry="731" fill="none" stroke="#8e6cb0" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="hero__inner">
          <div className="hero__cross" style={doveStyle} aria-hidden="true" />
          {hero.top && <p className="hero__top">{hero.top}</p>}
          <h1 id="hero-title" className="hero__title" aria-label={fullName}>
            <span className="hero__title-script" aria-hidden="true">{hero.eyebrow}</span>
          </h1>
          {hero.subtitle && <p className="hero__sub">{hero.subtitle}</p>}
          <p className="hero__name" aria-hidden="true">
            {name.slice(0, -1)}
            <span className="hero__name-last">{name.slice(-1)}</span>
          </p>
          {hero.surnames && <p className="hero__surnames" aria-hidden="true">{hero.surnames}</p>}
          {hero.date && <p className="hero__date">{hero.date}</p>}
        </div>
      </div>
    </Section>
  );
}
