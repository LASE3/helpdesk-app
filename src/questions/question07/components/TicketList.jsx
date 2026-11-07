export default function TicketList({ tickets, onSelect }) {
  if (tickets.length === 0) {
    return (
      <p className="waiting-empty">لا توجد تذاكر تطابق حد الانتظار المختار</p>
    );
  }

  return (
    <ul className="waiting-list">
      {tickets.map((ticket) => (
        <li className="waiting-ticket" key={ticket.id}>
          <div>
            <strong>{ticket.title}</strong>
            <span>{ticket.waitingMinutes} دقيقة انتظار</span>
          </div>
          <button type="button" onClick={() => onSelect(ticket)}>
            اختيار
          </button>
        </li>
      ))}
    </ul>
  );
}
