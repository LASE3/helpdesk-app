import { isActive } from "../data.js";
export default function TicketList({
  tickets,
  agents,
  selectedIds,
  onSelect,
  onEdit,
  onDelete,
  onStatus,
}) {
  return (
    <div>
      {tickets.length === 0 && <p>لا توجد نتائج مطابقة.</p>}
      {tickets.map((t) => (
        <article key={t.id} className="hw-ticket">
          <div className="hw-ticket-details">
            <label className="hw-check">
              <input
                type="checkbox"
                aria-label={`تحديد ${t.id}`}
                disabled={!isActive(t)}
                checked={selectedIds.includes(t.id)}
                onChange={() => onSelect(t.id)}
              />{" "}
              تحديد
            </label>
            <strong>{t.title}</strong>
            <small>
              {t.id} · {t.priority} · {t.status} ·{" "}
              {agents.find((a) => a.id === t.agentId)?.name || "غير مسندة"}
            </small>
          </div>
          <div className="hw-actions">
            <button className="secondary" onClick={() => onEdit(t)}>
              تعديل
            </button>
            <button className="danger" onClick={() => onDelete(t.id)}>
              حذف
            </button>
            {t.status === "Open" && (
              <button onClick={() => onStatus(t.id, "Pending")}>
                بدء المعالجة
              </button>
            )}
            {isActive(t) && (
              <button onClick={() => onStatus(t.id, "Closed")}>إغلاق</button>
            )}
            {t.status === "Closed" && (
              <button onClick={() => onStatus(t.id, "Open")}>إعادة فتح</button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
