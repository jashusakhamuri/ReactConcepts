export default function Section({ title, children }) {
  return (
    <section className="glass-card section">
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </section>
  );
}
