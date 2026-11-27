import { Section, SectionTitle } from './ui';

export default function Welcome({ config, laceTop, laceBottom }) {
  const { welcome } = config.content;

  return (
    <Section id="bienvenida" tone="ivory" laceTop={laceTop} laceBottom={laceBottom} labelledBy={welcome.title ? 'welcome-title' : undefined}>
      {welcome.title && <SectionTitle id="welcome-title" text={welcome.title} />}
      {(welcome.paragraphs ?? [welcome.text]).filter(Boolean).map((para) => (
        <p className="lead" key={para}>
          {para}
        </p>
      ))}
      {welcome.family?.length > 0 && (
        <dl className="family">
          {welcome.family.map(({ label, value }) => (
            <div className="family__row" key={label}>
              <dt className="family__label">{label}</dt>
              <dd className="family__value">
                {(Array.isArray(value) ? value : [value]).map((person) => (
                  <span className="family__person" key={person}>
                    {person}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {welcome.closing && <p className="lead welcome__closing">{welcome.closing}</p>}
    </Section>
  );
}
