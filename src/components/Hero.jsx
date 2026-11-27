import { Section } from './ui';

/* Cruz de la portada: cruz rellena con extremos en forma de flor. */
function Cross() {
  return (
    <svg className="hero__cross" viewBox="0 0 40 60" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <rect x="18" y="4" width="4" height="52" rx="2" />
        <rect x="8" y="16" width="24" height="4.5" rx="2.2" />
        <circle cx="20" cy="4.5" r="3.2" />
        <circle cx="20" cy="55.5" r="3.2" />
        <circle cx="7.5" cy="18.2" r="3" />
        <circle cx="32.5" cy="18.2" r="3" />
        <circle cx="20" cy="18.2" r="3.6" />
      </g>
    </svg>
  );
}

/* Marco floral (public/images/marco.svg) usado como máscara: el color sale de CSS. */
const frameStyle = {
  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
  maskImage: `url(${import.meta.env.BASE_URL}images/marco.svg)`,
};

/* Portada: marco arriba, el mismo en espejo abajo; dentro la cruz, la frase,
   el nombre y los apellidos en una línea. */
export default function Hero({ config, held }) {
  const { couple, content } = config;
  const { hero } = content;
  const name = hero.name ?? couple.names.join(' ');
  const fullName = [name, hero.surnames].filter(Boolean).join(' ');

  return (
    <Section id="portada" tone="ivory" held={held} className="hero hero--comunion" labelledBy="hero-title">
      <div className="hero__wreath">
        <div className="hero__frame hero__frame--top" style={frameStyle} aria-hidden="true" />
        <Cross />
        <div className="hero__inner">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__name-main" aria-label={fullName}>
            <span className="hero__name-line" aria-hidden="true">{name}</span>
            {hero.surnames && (
              <span className="hero__surnames" aria-hidden="true">{hero.surnames}</span>
            )}
          </h1>
          {hero.date && <p className="hero__date">{hero.date}</p>}
        </div>
        <div className="hero__frame hero__frame--bottom" style={frameStyle} aria-hidden="true" />
      </div>
    </Section>
  );
}
