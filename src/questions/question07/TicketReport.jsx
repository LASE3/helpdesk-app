import { useEffect, useMemo, useRef, useState } from "react";
import { tickets } from "./data";
import TicketList from "./components/TicketList";

export default function TicketReport() {
  const [minimumWaiting, setMinimumWaiting] = useState(60);
  const [note, setNote] = useState("");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const noteRef = useRef(null);

  const matchingTickets = useMemo(() => {
    console.log("Calculating tickets");
    return tickets.filter((ticket) => ticket.waitingMinutes >= minimumWaiting);
  }, [minimumWaiting]);

  const resultCount = matchingTickets.length;
  const firstFive = matchingTickets.slice(0, 5);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Tickets: ${resultCount}`;
    return () => {
      document.title = previousTitle;
    };
  }, [resultCount]);

  function handleSelect(ticket) {
    setSelectedTicket(ticket);
  }

  return (
    <section className="waiting-report" dir="rtl">
      <header className="waiting-heading">
        <p className="waiting-eyebrow">React Session 05</p>
        <h2>تقرير أوقات انتظار التذاكر</h2>
        <p>اعرض التذاكر التي تجاوزت حد الانتظار الذي تحدده.</p>
      </header>

      <div className="waiting-panel">
        <label htmlFor="minimum-waiting">الحد الأدنى للانتظار</label>
        <select
          id="minimum-waiting"
          value={minimumWaiting}
          onChange={(event) => setMinimumWaiting(Number(event.target.value))}
        >
          <option value={0}>جميع التذاكر (0)</option>
          <option value={30}>انتظار 30 دقيقة فأكثر</option>
          <option value={60}>انتظار 60 دقيقة فأكثر</option>
          <option value={121}>انتظار 121 دقيقة فأكثر</option>
        </select>
        <p className="waiting-total" aria-live="polite">
          عدد النتائج المطابقة:{" "}
          <strong>{resultCount.toLocaleString("en-US")}</strong>
        </p>
        <h3>أول خمس تذاكر مطابقة</h3>
        <TicketList tickets={firstFive} onSelect={handleSelect} />
        <p className="waiting-selected" aria-live="polite">
          آخر تذكرة مختارة:{" "}
          <strong>
            {selectedTicket ? selectedTicket.title : "لم تُحدّد تذكرة بعد"}
          </strong>
        </p>
      </div>

      <div className="waiting-panel">
        <div className="waiting-note-heading">
          <label htmlFor="supervisor-note">ملاحظة المشرف</label>
          <button type="button" onClick={() => noteRef.current?.focus()}>
            كتابة ملاحظة
          </button>
        </div>
        <textarea
          id="supervisor-note"
          ref={noteRef}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={4}
          placeholder="اكتب ملاحظتك هنا..."
        />
        <p className="waiting-preview">
          معاينة الملاحظة: {note || "لا توجد ملاحظة بعد"}
        </p>
      </div>
    </section>
  );
}
