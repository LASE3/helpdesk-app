export default function TicketForm({
  form,
  setForm,
  editingId,
  onSubmit,
  onCancel,
  inputRef,
  onFocus,
}) {
  return (
    <form className="hw-form" onSubmit={onSubmit}>
      <label>
        العنوان
        <input
          ref={inputRef}
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, title: e.target.value }))
          }
        />
      </label>
      <label>
        الأولوية
        <select
          value={form.priority}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, priority: e.target.value }))
          }
        >
          <option>Normal</option>
          <option>Urgent</option>
        </select>
      </label>
      <button type="submit">{editingId ? "حفظ التعديل" : "إضافة تذكرة"}</button>
      {editingId && (
        <button type="button" className="secondary" onClick={onCancel}>
          إلغاء التعديل
        </button>
      )}
      <button type="button" className="secondary" onClick={onFocus}>
        التركيز على العنوان
      </button>
    </form>
  );
}
