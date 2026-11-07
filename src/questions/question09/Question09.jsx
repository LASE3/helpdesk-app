import { useRef, useState } from "react";
import { tickets } from "./data.js";
import TicketList from "./components/TicketList.jsx";
import WorkSession from "./components/WorkSession.jsx";
import SessionHistory from "./components/SessionHistory.jsx";
import StatCard from "./components/StatCard.jsx";
import "../../style/question09.css";
export default function Question09() {
  const [activeId, setActiveId] = useState(null);
  const [sessions, setSessions] = useState([]);
  const nextId = useRef(1);
  const total = sessions.reduce((sum, s) => sum + s.seconds, 0);
  const ticket = tickets.find((t) => t.id === activeId);
  function saveSession(session) {
    setSessions((prev) => [
      ...prev,
      { id: `session-${nextId.current++}`, ...session },
    ]);
    setActiveId(null);
  }
  return (
    <div className="hw hw09" dir="rtl">
      <h2>09 — جلسات معالجة التذاكر بمؤقت</h2>
      <div className="hw-stats">
        <StatCard label="الجلسات المحفوظة" value={sessions.length} />
        <StatCard label="مجموع الثواني" value={total} />
      </div>
      <TicketList tickets={tickets} activeId={activeId} onOpen={setActiveId} />
      {ticket && (
        <WorkSession
          key={ticket.id}
          ticket={ticket}
          onSave={saveSession}
          onCancel={() => setActiveId(null)}
        />
      )}
      <section className="hw-panel">
        <h3>مجموع الثواني لكل تذكرة</h3>
        {tickets.map((t) => (
          <p key={t.id}>
            {t.title} ({t.id}):{" "}
            {sessions
              .filter((s) => s.ticketId === t.id)
              .reduce((sum, s) => sum + s.seconds, 0)}{" "}
            ثانية
          </p>
        ))}
      </section>
      <SessionHistory sessions={sessions} tickets={tickets} />
    </div>
  );
}
