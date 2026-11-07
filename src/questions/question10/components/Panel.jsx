export default function Panel({ title, children }) {
  return (
    <section className="hw-panel">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
