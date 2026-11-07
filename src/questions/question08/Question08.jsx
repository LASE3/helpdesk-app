import { useEffect, useRef, useState } from "react";
import { initialTickets } from "./data.js";
import StatCard from "./components/StatCard.jsx";
import TicketForm from "./components/TicketForm.jsx";
import TicketList from "./components/TicketList.jsx";
import NoteEditor from "./components/NoteEditor.jsx";
import "../../style/question08.css";
export default function Question08() {
  const [tickets, setTickets] = useState(initialTickets);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const nextId = useRef(5);
  const openCount = tickets.filter((t) => t.status === "Open").length;
  const urgentOpen = tickets.filter(
    (t) => t.status === "Open" && t.priority === "Urgent",
  ).length;
  useEffect(() => {
    const old = document.title;
    document.title = `Open Tickets: ${openCount}`;
    return () => {
      document.title = old;
    };
  }, [openCount]);
  const filtered = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!urgentOnly || t.priority === "Urgent"),
  );
  const editingTicket = tickets.find((t) => t.id === editingId);
  function addTicket(e) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 5) {
      setError("العنوان يجب أن يحتوي على 5 أحرف على الأقل.");
      return;
    }
    setTickets((prev) => [
      ...prev,
      {
        id: `t${nextId.current++}`,
        title: clean,
        priority,
        status: "Open",
        note: "",
      },
    ]);
    setTitle("");
    setPriority("Normal");
    setSearch("");
    setUrgentOnly(false);
    setError("");
  }
  function startEdit(ticket) {
    setEditingId(ticket.id);
    setDraft(ticket.note);
  }
  function saveNote() {
    setTickets((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, note: draft } : t)),
    );
    setEditingId(null);
    setDraft("");
  }
  function toggle(id) {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Open" ? "Closed" : "Open" }
          : t,
      ),
    );
  }
  return (
    <div className="hw hw08" dir="rtl">
      <h2>08 — لوحة متابعة التذاكر وملاحظاتها</h2>
      <div className="hw-stats">
        <StatCard label="إجمالي التذاكر" value={tickets.length} />
        <StatCard label="المفتوحة" value={openCount} />
        <StatCard label="المفتوحة العاجلة" value={urgentOpen} />
      </div>
      <TicketForm
        {...{ title, setTitle, priority, setPriority, error, inputRef }}
        onSubmit={addTicket}
        onFocus={() => inputRef.current?.focus()}
      />
      <section className="hw-panel hw-filters">
        <label>
          البحث بالعنوان
          <input value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label className="hw-check">
          <input
            type="checkbox"
            checked={urgentOnly}
            onChange={(e) => setUrgentOnly(e.target.checked)}
          />{" "}
          العاجلة فقط
        </label>
      </section>
      {editingTicket && (
        <NoteEditor
          ticket={editingTicket}
          draft={draft}
          setDraft={setDraft}
          onSave={saveNote}
          onCancel={() => setEditingId(null)}
        />
      )}
      <TicketList tickets={filtered} onEditNote={startEdit} onToggle={toggle} />
    </div>
  );
}
