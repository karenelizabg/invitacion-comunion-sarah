import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Section, SectionTitle } from './ui';

/**
 * Galería: mosaico de dos columnas; al tocar una foto se abre en grande
 * (flechas, Esc y toque fuera para cerrar). El visor va en el <body> para quedar por encima del encaje y de las demás secciones. Las fotos viven en `config.gallery.photos`.
 */
export default function Gallery({ config, laceTop, laceBottom }) {
  const { title, photos } = config.gallery;
  const [open, setOpen] = useState(null); // índice de la foto abierta o null

  const step = useCallback((dir) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)), [photos.length]);

  // Botones del carrusel: avanza a la siguiente foto; de la última vuelve a la primera.
  const listRef = useRef(null);
  const slide = (dir) => {
    const el = listRef.current;
    if (!el) return;
    const items = [...el.children];
    const base = el.getBoundingClientRect().left;
    const pos = items.map((it) => it.getBoundingClientRect().left - base + el.scrollLeft);
    const cur = pos.reduce((best, p, k) => (Math.abs(p - el.scrollLeft - 20) < Math.abs(pos[best] - el.scrollLeft - 20) ? k : best), 0);
    const next = (cur + dir + items.length) % items.length;
    el.scrollTo({ left: pos[next] - 20, behavior: 'smooth' });
  };

  // Precarga todas las fotos al entrar: el carrusel y el visor no esperan al descargarlas.
  useEffect(() => {
    photos.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
      img.decode?.().catch(() => {});
    });
  }, [photos]);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  return (
    <Section id="galeria" tone="ivory" laceTop={laceTop} laceBottom={laceBottom} labelledBy={title ? 'gallery-title' : undefined}>
      {title && <SectionTitle id="gallery-title" text={title} />}

      {photos.length > 0 && (
        <div className="gallery-wrap">
          <ul className="gallery" ref={listRef}>
            {photos.map((photo, i) => (
              <li key={photo.src} className="gallery__item">
                <button type="button" className="gallery__btn" onClick={() => setOpen(i)} aria-label={photo.alt || `Foto ${i + 1}`}>
                  <img src={photo.src} alt={photo.alt || ''} decoding="async" />
                </button>
              </li>
            ))}
          </ul>
          {photos.length > 1 && (
            <>
              <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => slide(-1)} aria-label="Foto anterior">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => slide(1)} aria-label="Foto siguiente">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </>
          )}
        </div>
      )}

      {open !== null && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(null)}>
          <img className="lightbox__img" src={photos[open].src} alt={photos[open].alt || ''} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lightbox__close" onClick={() => setOpen(null)} aria-label="Cerrar">×</button>
          {photos.length > 1 && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Anterior">‹</button>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Siguiente">›</button>
            </>
          )}
        </div>,
        document.body,
      )}
    </Section>
  );
}
