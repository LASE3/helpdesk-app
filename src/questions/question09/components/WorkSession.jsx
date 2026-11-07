import { useEffect, useRef, useState } from "react";
export default function WorkSession({ ticket, onSave, onCancel }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [confirmCancel, setConfirmCancel] = useState(false);
  const intervalRef = useRef(null);
  const noteRef = useRef(null);
  const savedRef = useRef(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [running]);
  useEffect(() => {
    const previous = document.title;
    document.title = `Working on: ${ticket.id}`;
    return () => {
      document.title = previous;
    };
  }, [ticket.id]);
  function save() {
    if (savedRef.current) return;
    if (running || savedRef.current) return;
    if (seconds <= 0) {
      setError("شغّل المؤقت أولاً.");
      return;
    }
    if (note.trim().length < 10) {
      setError("الملاحظة يجب أن تحتوي على 10 أحرف على الأقل.");
      return;
    }
    savedRef.current = true;
    setSaved(true);
    onSave({ ticketId: ticket.id, seconds, note: note.trim() });
  }
  return (
    <section className="hw-panel">
      <h3>
        جلسة العمل — {ticket.title} ({ticket.id})
      </h3>
      <div className="hw-timer">{seconds} ثانية</div>
      <div className="hw-actions">
        <button disabled={running} onClick={() => setRunning(true)}>
          تشغيل / استكمال
        </button>
        <button
          className="secondary"
          disabled={!running}
          onClick={() => setRunning(false)}
        >
          إيقاف مؤقت
        </button>
      </div>
      <label>
        ملاحظة الجلسة
        <textarea
          ref={noteRef}
          rows="3"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <div className="hw-actions">
        <button className="secondary" onClick={() => noteRef.current?.focus()}>
          كتابة ملاحظة
        </button>
        <button disabled={running || saved} onClick={save}>
          إنهاء وحفظ
        </button>
        <button className="danger" onClick={() => setConfirmCancel(true)}>
          إلغاء الجلسة
        </button>
      </div>
      {error && (
        <p role="alert" className="hw-error">
          {error}
        </p>
      )}
      {confirmCancel && (
        <div className="hw-confirm" role="group" aria-label="تأكيد الإلغاء">
          <p>هل تريد إلغاء الجلسة دون حفظ؟</p>
          <button className="danger" onClick={onCancel}>
            تأكيد الإلغاء
          </button>
          <button className="secondary" onClick={() => setConfirmCancel(false)}>
            تراجع
          </button>
        </div>
      )}
    </section>
  );
}
