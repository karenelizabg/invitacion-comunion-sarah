import { Section, SectionTitle, Button } from './ui';
export default function RSVP({ config, laceTop, laceBottom }) {
  const { rsvp } = config;

  const phone = rsvp.whatsapp.replace(/\D/g, '');
  // WhatsApp sin mensaje precargado si hay número; si no, el formulario; si no hay ninguno, el botón queda inactivo.
  const href = phone ? `https://wa.me/${phone}` : rsvp.formUrl;

  const base = import.meta.env.BASE_URL;
  return (
    <Section id="confirmacion" tone="ivory" className="rsvp rsvp--sobre" laceTop={laceTop} laceBottom={laceBottom} labelledBy="rsvp-title">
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
              {rsvp.leadStrong && (
                <>
                  <br />
                  <span className="rsvp__lead-strong">{rsvp.leadStrong}</span>
                </>
              )}
            </p>
          )}
          <Button variant="light" href={href || undefined} disabled={!href}>
            {rsvp.button}
          </Button>
        </div>
        <img className="rsvp__seal" src={`${base}images/rsvp-sello.png`} alt="" aria-hidden="true" />
        </div>
      </div>
    </Section>
  );
}
