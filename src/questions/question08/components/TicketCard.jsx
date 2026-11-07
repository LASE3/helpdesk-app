export default function TicketCard({ ticket, onEditNote, onToggle }) {
  return (
    <article className="hw-ticket">
      <div>
        <strong>{ticket.title}</strong>
        <small>
          {ticket.id} · {ticket.priority} · {ticket.status}
        </small>
        <p>الملاحظة: {ticket.note || "لا توجد ملاحظة"}</p>
      </div>
      <div className="hw-actions">
        <button onClick={() => onEditNote(ticket)}>تعديل الملاحظة</button>
        <button className="secondary" onClick={() => onToggle(ticket.id)}>
          {ticket.status === "Open" ? "إغلاق" : "إعادة فتح"}
        </button>
      </div>
    </article>
  );
}
