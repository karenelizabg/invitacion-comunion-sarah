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

/* Guirnalda floral de la portada (dibujo propio): un arco de tallo, hojas y flores
   a un lado; el otro lado es el mismo dibujo en espejo. */
function GarlandHalf() {
  const leaves = [
    [112, 36, -35], [92, 62, -60], [76, 96, -80], [62, 134, -100], [46, 168, -120], [34, 204, -140],
    [126, 22, 20], [140, 40, 60], [104, 14, -10], [150, 60, 40],
  ];
  return (
    <g>
      <path d="M150 18 C112 14 80 34 70 78 C60 120 42 146 22 170 C8 186 14 214 40 226 C68 240 50 238 40 226" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M70 78 C64 60 56 52 46 50" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="13" ry="6" transform={`rotate(${r} ${x} ${y})`} fill="currentColor" opacity="0.85" />
      ))}
      {[[118, 30], [54, 104], [30, 176], [82, 10]].map(([x, y], i) => (
        <g key={`f${i}`} fill="currentColor">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * 6} cy={y + Math.sin((a * Math.PI) / 180) * 6} r="4" />
          ))}
          <circle cx={x} cy={y} r="2.5" fill="var(--outer, #3a2945)" />
        </g>
      ))}
    </g>
  );
}

function Garland({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 260" aria-hidden="true" focusable="false">
      <GarlandHalf />
      <g transform="translate(300 0) scale(-1 1)">
        <GarlandHalf />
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
        <Garland className="hero__garland" />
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
