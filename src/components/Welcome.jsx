import { Section, SectionTitle } from './ui';

export default function Welcome({ config, laceTop, laceBottom }) {
  const { welcome } = config.content;

  return (
    <Section id="bienvenida" tone="ivory" laceTop={laceTop} laceBottom={laceBottom} labelledBy="welcome-title">
      <SectionTitle id="welcome-title" text={welcome.title} />
      <p className="lead">{welcome.text}</p>
      {welcome.family?.length > 0 && (
        <dl className="family">
          {welcome.family.map(({ label, value }) => (
            <div className="family__row" key={label}>
              <dt className="family__label">{label}</dt>
              <dd className="family__value">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  );
}
