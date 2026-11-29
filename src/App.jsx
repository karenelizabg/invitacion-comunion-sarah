import { useRef, useState } from 'react';

import Opening from './components/Opening';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Polaroids from './components/Polaroids';
import DateSection from './components/DateSection';
import Itinerary from './components/Itinerary';
import { Banner, LocationPhoto, EndPhoto } from './components/Banner';
import Location from './components/Location';
import DressCode from './components/DressCode';
import Gallery from './components/Gallery';
import RSVP from './components/RSVP';
import Gifts from './components/Gifts';
import Closing from './components/Closing';
import MusicToggle from './components/MusicToggle';

/**
 * Orden de la invitación (el de la referencia) y tono de fondo de cada sección.
 * `key` coincide con `config.sections`. El encaje aparece solo donde una sección
 * marfil linda con otra de distinto tono; `plainAfter` evita el encaje cuando la
 * sección sigue a las indicadas.
 */
const SECTIONS = [
  { key: 'hero', tone: 'olive', always: true, Component: Hero },
  { key: 'welcome', tone: 'ivory', Component: Welcome },
  { key: 'polaroids', tone: 'ivory', Component: Polaroids },
  { key: 'date', tone: 'ivory', Component: DateSection },
  { key: 'banner', tone: 'photo', Component: Banner },
  { key: 'location', tone: 'photo', Component: Location },
  { key: 'itinerary', tone: 'mist', Component: Itinerary },
  { key: 'dressCode', tone: 'ivory', Component: DressCode },
  { key: 'gallery', tone: 'ivory', Component: Gallery },
  { key: 'rsvp', tone: 'olive', Component: RSVP },
  { key: 'locationPhoto', tone: 'photo', Component: LocationPhoto },
  { key: 'gifts', tone: 'ivory', Component: Gifts },
  { key: 'closing', tone: 'olive', Component: Closing },
  { key: 'endPhoto', tone: 'photo', Component: EndPhoto },
];

export default function App({ config }) {
  const { music, sections } = config;
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  // La portada espera a que el sobre se abra para hacer su entrada.
  const [revealed, setRevealed] = useState(!sections.opening);
  const hasMusic = music.enabled && Boolean(music.src);

  // La reproducción siempre nace de un toque del invitado (botón o apertura).
  const startMusic = () => {
    const el = audio.current;
    if (!el) return;
    el.volume = music.volume;
    // Empieza desde el segundo indicado (music.startAt) en cada apertura.
    el.currentTime = music.startAt ?? 0;
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const toggleMusic = () => {
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
    } else {
      startMusic();
    }
  };

  const active = SECTIONS.filter(({ key, always }) => always || sections[key] !== false);

  return (
    <>
      {sections.opening && <Opening config={config} onOpen={hasMusic ? startMusic : undefined} onReveal={() => setRevealed(true)} />}

      <main className="invitation">
        {hasMusic && (
          <>
            <audio ref={audio} src={music.src} loop={music.loop} preload="none" />
            <MusicToggle music={music} playing={playing} onToggle={toggleMusic} />
          </>
        )}

        {/* Sin encaje en toda la invitación (Karen lo pidió). */}
        {active.map(({ key, Component }) => (
          <Component key={key} config={config} held={!revealed} laceTop={key === 'welcome' || key === 'closing'} laceBottom={key === 'welcome' || key === 'closing'} />
        ))}
      </main>
    </>
  );
}
