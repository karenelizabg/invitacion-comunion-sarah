import { Section } from './ui';

/* Cruz de la portada: cruz rellena con extremos en forma de flor (como la referencia). */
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

/* Portada: marco de arco con cruz, texto de invitación y el nombre de la protagonista. */
export default function Hero({ config, held }) {
  const { couple, content } = config;
  const { hero } = content;

  return (
    <Section id="portada" tone="ivory" held={held} className="hero hero--comunion" labelledBy="hero-title">
      <div className="hero__arch">
        <div className="hero__inner">
          <Cross />
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__name-main" aria-label={hero.nameLines ? hero.nameLines.join(' ') : couple.names.join(' ')}>
            {(hero.nameLines ?? couple.names).map((line) => (
              <span key={line} className="hero__name-line" aria-hidden="true">
                {line}
              </span>
            ))}
          </h1>
          <p className="hero__sub">{hero.subtitle}</p>
        </div>
      </div>
    </Section>
  );
}
