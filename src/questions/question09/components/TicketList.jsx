export default function TicketList({ tickets, activeId, onOpen }) {
  return (
    <section className="hw-panel">
      <h3>التذاكر</h3>
      {tickets.map((t) => (
        <div className="hw-ticket" key={t.id}>
          <div>
            <strong>{t.title}</strong>
            <small>
              {t.id} · {t.status}
            </small>
          </div>
          {t.status === "Open" && (
            <button disabled={activeId !== null} onClick={() => onOpen(t.id)}>
              فتح جلسة
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
