import { Section } from './ui';

/* ── Guirnalda floral de la portada (dibujo propio, estilo grabado) ─────────────
   Un tallo en arco sobre el texto, con campanitas colgando, hojas con nervaduras,
   rosetas y lirios a los lados. Se dibuja la mitad izquierda y se refleja. */
const CX = 200;
const CY = 205;
const R = 150;
const onArc = (deg, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [+(CX + Math.cos(a) * r).toFixed(1), +(CY - Math.sin(a) * r).toFixed(1)];
};

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round', strokeLinejoin: 'round' };
const body = { fill: 'currentColor', fillOpacity: 0.16, stroke: 'currentColor', strokeWidth: 1.1, strokeLinejoin: 'round' };

function Leaf({ at, rot, len = 26, w = 8 }) {
  const d = `M0 0C${len * 0.2} ${-w} ${len * 0.65} ${-w * 1.1} ${len} 0C${len * 0.65} ${w} ${len * 0.2} ${w * 0.9} 0 0Z`;
  const veins =
    `M1 0Q${len * 0.5} ${-w * 0.12} ${len * 0.92} 0` +
    `M${len * 0.28} ${-w * 0.06}l${len * 0.16} ${-w * 0.55}M${len * 0.52} ${-w * 0.1}l${len * 0.14} ${-w * 0.5}` +
    `M${len * 0.3} ${w * 0.02}l${len * 0.15} ${w * 0.5}M${len * 0.55} ${w * 0.02}l${len * 0.13} ${w * 0.45}`;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${rot})`}>
      <path d={d} {...body} />
      <path d={veins} {...line} strokeWidth={0.7} />
    </g>
  );
}

/* Campanita colgante: tallo curvo, cáliz, corola con pliegues y estambres. */
function Bell({ at, rot = 0, s = 1 }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C4 4 4 9 2 14" {...line} />
      <path d="M-4 14C-5 20-7 25-10 30C-6 29-4 31-2 33C0 31 4 31 6 33C8 31 10 29 14 30C11 25 9 20 8 14Z" {...body} />
      <path d="M-4 14C-1 11 5 11 8 14M2 15V31M-1 16C-3 22-5 27-6 30M5 16C7 22 9 27 10 30" {...line} strokeWidth={0.7} />
      <path d="M1 33L0 39M3 33L5 38" {...line} strokeWidth={0.7} />
      <circle cx="0" cy="39.6" r="1" fill="currentColor" />
      <circle cx="5.2" cy="38.6" r="1" fill="currentColor" />
    </g>
  );
}

/* Lirio de trompeta abierto hacia +x. */
function Lily({ at, rot, s = 1 }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C6 -2 14 -6 20 -14C24 -20 30 -22 36 -20C32 -16 30 -12 30 -8C34 -6 40 -4 44 0C40 4 34 6 30 8C30 12 32 16 36 20C30 22 24 20 20 14C14 6 6 2 0 0Z" {...body} />
      <path d="M3 0C14 -4 22 -10 32 -18M3 0H41M3 0C14 4 22 10 32 18" {...line} strokeWidth={0.7} />
      <path d="M10 0C22 -3 34 -6 47 -10M10 1C22 2 34 3 49 3M10 1C22 4 32 8 45 13" {...line} strokeWidth={0.6} />
      <circle cx="47.5" cy="-10.2" r="1.3" fill="currentColor" />
      <circle cx="49.5" cy="3" r="1.3" fill="currentColor" />
      <circle cx="45.5" cy="13.3" r="1.3" fill="currentColor" />
    </g>
  );
}

function Rosette({ at, r = 5 }) {
  const [x, y] = at;
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx={x} cy={y - r} rx={r * 0.55} ry={r} transform={`rotate(${a} ${x} ${y})`} {...body} />
      ))}
      <circle cx={x} cy={y} r={r * 0.35} fill="currentColor" />
    </g>
  );
}

function Curl({ at, flip = 1 }) {
  const [x, y] = at;
  const f = flip;
  return <path d={`M${x} ${y}c${-4 * f} -6 ${-12 * f} -6 ${-14 * f} 0c${-2 * f} 6 ${4 * f} 10 ${8 * f} 7c${3 * f} -2 ${2 * f} -6 ${-1 * f} -6`} {...line} strokeWidth={0.9} />;
}

function GarlandHalf() {
  const outer = [
    [96, 22, 28], [106, 26, -30], [116, 24, 30], [128, 28, -28], [138, 26, 30],
    [150, 28, -26], [168, 30, 28], [178, 30, -24], [190, 26, 26],
  ];
  return (
    <g>
      {/* Tallo principal en arco que termina en espiral. */}
      <path d="M200 55A150 150 0 0 0 50 205C48 222 40 236 28 238C18 240 14 230 20 226C24 223 28 228 25 231" {...line} strokeWidth={1.6} />
      {/* Tallos secundarios. */}
      <path d={`M${onArc(112).join(' ')}C150 44 140 30 124 26`} {...line} />
      <path d={`M${onArc(142).join(' ')}C82 92 70 84 58 86`} {...line} />

      {outer.map(([deg, len, tilt], i) => (
        <Leaf key={`o${i}`} at={onArc(deg, R + 1)} rot={-deg + tilt} len={len} w={len * 0.3} />
      ))}
      <Leaf at={onArc(100, R - 1)} rot={-100 + 180 + 30} len={16} w={5} />
      <Leaf at={onArc(132, R - 1)} rot={-132 + 180 - 30} len={16} w={5} />

      <Bell at={onArc(104)} rot={6} s={1.05} />
      <Bell at={onArc(124)} rot={-4} s={1.15} />
      <Bell at={onArc(146)} rot={8} s={1.05} />

      <Rosette at={[124, 26]} r={5} />
      <Rosette at={[58, 86]} r={5.5} />
      <Curl at={[150, 34]} />
      <Curl at={[70, 70]} />

      <Lily at={onArc(162)} rot={-168} />
      <Lily at={[46, 224]} rot={150} s={0.9} />
    </g>
  );
}

function Garland({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 400 260" aria-hidden="true" focusable="false">
      <GarlandHalf />
      <g transform="translate(400 0) scale(-1 1)">
        <GarlandHalf />
      </g>
      {/* Remate central: dos hojas hacia arriba y una roseta. */}
      <Leaf at={[200, 55]} rot={-62} len={20} w={6} />
      <Leaf at={[200, 55]} rot={-118} len={20} w={6} />
      <Rosette at={[200, 46]} r={6} />
    </svg>
  );
}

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

/* Portada: guirnalda floral como marco, cruz, texto de invitación y nombre. */
export default function Hero({ config, held }) {
  const { couple, content } = config;
  const { hero } = content;
  const lines = hero.nameLines ?? couple.names;

  return (
    <Section id="portada" tone="ivory" held={held} className="hero hero--comunion" labelledBy="hero-title">
      <div className="hero__wreath">
        <Garland className="hero__garland" />
        <Garland className="hero__garland hero__garland--bottom" />
        <div className="hero__inner">
          <Cross />
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__name-main" aria-label={lines.join(' ')}>
            {lines.map((line) => (
              <span key={line} className="hero__name-line" aria-hidden="true">
                {line}
              </span>
            ))}
          </h1>
          {hero.subtitle && <p className="hero__sub">{hero.subtitle}</p>}
          {hero.details?.length > 0 && (
            <div className="hero__details">
              {hero.details.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
