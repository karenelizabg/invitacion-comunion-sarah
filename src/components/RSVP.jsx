import { useState } from 'react';
import { Section, SectionTitle, Button } from './ui';
import { coupleLabel, fill, formatLongDate, formatTime } from '../utils/dates';

export default function RSVP({ config, laceTop, laceBottom }) {
  const { rsvp, event, couple } = config;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [count, setCount] = useState('1');
  const [error, setError] = useState('');
  // Número de pases: viene del enlace (?pases=1 a 5) o, si no hay, de la configuración.
  const urlPasses = Number(new URLSearchParams(window.location.search).get('pases'));
  const passes = Number.isInteger(urlPasses) && urlPasses >= 1 && urlPasses <= 5 ? urlPasses : Number(rsvp.passes) || 1;
  const maxPasses = passes;
  const leadStrongText = `${passes} ${passes === 1 ? 'PASE' : 'PASES'}`;

  const phone = rsvp.whatsapp.replace(/\D/g, '');
  // WhatsApp sin mensaje precargado si hay número; si no, el formulario; si no hay ninguno, el botón queda inactivo.
  const href = phone ? null : rsvp.formUrl;

  // Mensaje prellenado con el nombre y los pases que escribe la persona en el modal.
  const sendConfirmation = (event_) => {
    event_.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError('Escribe tu nombre.');
      return;
    }
    const total = Number(count);
    const text = `¡Hola! Confirmo con mucho gusto mi asistencia a la Primera Comunión de ${coupleLabel(couple)}\n\nNombre: ${cleanName}\nNúmero de pases: ${total}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  const base = import.meta.env.BASE_URL;
  return (
    <Section id="confirmacion" tone="ivory" className={`rsvp rsvp--sobre${open ? ' rsvp--open' : ''}`} laceTop={laceTop} laceBottom={laceBottom} labelledBy="rsvp-title">
      {/* Capas del sobre (todas del mismo lienzo): sobre abierto, encaje y tarjeta. */}
      <div className="rsvp__stage">
        <img className="rsvp__layer rsvp__envelope" src={`${base}images/rsvp-sobre-recorte.png`} alt="" aria-hidden="true" />
        {/* Flores blancas sobre la esquina inferior izquierda del sobre (debajo de la tarjeta). */}
        <img className="rsvp__flowers" src={`${base}images/nuevaflor.png`} alt="" aria-hidden="true" />
        {/* Encaje y tarjeta forman un solo componente, bajado 40 px sobre el sobre. */}
        <div className="rsvp__set">
          <img className="rsvp__lace" src={`${base}images/rsvp-encaje-horizontal.png`} alt="" aria-hidden="true" />
        <div className="rsvp__card">
          <SectionTitle id="rsvp-title" className="rsvp__title" text={rsvp.title} />
          {rsvp.lead && (
            <p className="rsvp__lead">
              {rsvp.lead}
              {leadStrongText && (
                <>
                  <br />
                  <span className="rsvp__lead-strong">{leadStrongText}</span>
                </>
              )}
              {rsvp.leadTail && (
                <>
                  <br />
                  {rsvp.leadTail}
                </>
              )}
            </p>
          )}
          {phone ? (
            <Button variant="light" onClick={() => { setError(''); setOpen(true); }}>
              {rsvp.button}
            </Button>
          ) : (
            <Button variant="light" href={href || undefined} disabled={!href}>
              {rsvp.button}
            </Button>
          )}
          {open && (
          <form className="rsvp__form" onSubmit={sendConfirmation}>
          
          <label className="rsvp-modal__field">
          <span>Tu nombre</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <label className="rsvp-modal__field">
          <span>Número de pases (máximo {maxPasses})</span>
          <select value={count} onChange={(e) => setCount(e.target.value)}>
          {Array.from({ length: maxPasses }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>{n}</option>
          ))}
          </select>
          </label>
          {error && <p className="rsvp-modal__error">{error}</p>}
          <div className="rsvp-modal__actions">
          <button type="button" className="rsvp-modal__btn rsvp-modal__btn--ghost" onClick={() => setOpen(false)}>Cancelar</button>
          <button type="submit" className="btn btn--light">Enviar</button>
          </div>
          </form>
          )}
        </div>
        <img className="rsvp__seal" src={`${base}images/rsvp-sello.png`} alt="" aria-hidden="true" />
        </div>
      </div>
    </Section>
  );
}
