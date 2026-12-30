export default function SectionHeading({ eyebrow, title, text, align = 'left', dark = false }) {
  return (
    <div className={`section-heading align-${align} ${dark ? 'on-dark' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}
