export default function TicketForm({
  title,
  setTitle,
  priority,
  setPriority,
  onSubmit,
  inputRef,
  error,
  onFocus,
}) {
  return (
    <section className="hw-panel">
      <h3>إضافة تذكرة</h3>
      <form onSubmit={onSubmit} className="hw-form">
        <label>
          العنوان
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان التذكرة"
          />
        </label>
        <label>
          الأولوية
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Normal</option>
            <option>Urgent</option>
          </select>
        </label>
        <button type="submit">إضافة</button>
        <button type="button" className="secondary" onClick={onFocus}>
          التركيز على العنوان
        </button>
        {error && (
          <p role="alert" className="hw-error">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
