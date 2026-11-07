export default function NoteEditor({
  ticket,
  draft,
  setDraft,
  onSave,
  onCancel,
}) {
  return (
    <section className="hw-panel">
      <h3>
        تعديل ملاحظة {ticket.id} — {ticket.title}
      </h3>
      <textarea
        aria-label="مسودة الملاحظة"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows="3"
      />
      <div className="hw-actions">
        <button onClick={onSave}>حفظ</button>
        <button className="secondary" onClick={onCancel}>
          إلغاء
        </button>
      </div>
    </section>
  );
}
