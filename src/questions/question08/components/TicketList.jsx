import TicketCard from "./TicketCard.jsx";
export default function TicketList({ tickets, onEditNote, onToggle }) {
  return (
    <section className="hw-panel">
      <h3>التذاكر ({tickets.length})</h3>
      {tickets.length ? (
        tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onEditNote={onEditNote}
            onToggle={onToggle}
          />
        ))
      ) : (
        <p>لا توجد نتائج مطابقة.</p>
      )}
    </section>
  );
}
