export default function SessionHistory({ sessions, tickets }) {
  return (
    <section className="hw-panel">
      <h3>سجل الجلسات</h3>
      {sessions.length === 0 ? (
        <p>لا توجد جلسات محفوظة.</p>
      ) : (
        sessions.map((s) => (
          <article className="hw-ticket" key={s.id}>
            <div>
              <strong>
                {tickets.find((t) => t.id === s.ticketId)?.title} ({s.ticketId})
              </strong>
              <small>{s.seconds} ثانية</small>
              <p>{s.note}</p>
            </div>
          </article>
        ))
      )}
    </section>
  );
}
