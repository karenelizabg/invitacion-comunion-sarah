export default function MusicToggle({ music, playing, onToggle }) {
  const label = playing ? music.labelOn : music.labelOff;
  return (
    <div className="music">
      <button type="button" className="music__btn" onClick={onToggle} aria-pressed={playing} aria-label={label} title={label}>
        {/* Ícono de bocina (sin texto visible). */}
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          <path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor" />
          {playing ? (
            <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          ) : (
            <path d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
      </button>
    </div>
  );
}
