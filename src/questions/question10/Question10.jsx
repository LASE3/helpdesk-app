import { useEffect, useMemo, useRef, useState } from "react";
import { agents, initialTickets, isActive, agentLoad } from "./data.js";
import Panel from "./components/Panel.jsx";
import StatCard from "./components/StatCard.jsx";
import AgentCard from "./components/AgentCard.jsx";
import TicketForm from "./components/TicketForm.jsx";
import TicketList from "./components/TicketList.jsx";
import "../../style/question10.css";
const blank = { title: "", priority: "Normal" };
export default function Question10() {
  const [tickets, setTickets] = useState(initialTickets);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [agentFilter, setAgentFilter] = useState("All");
  const [targetAgent, setTargetAgent] = useState("e1");
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);
  const nextId = useRef(7);
  const report = useMemo(
    () => agents.map((a) => ({ ...a, load: agentLoad(tickets, a.id) })),
    [tickets],
  );
  const activeCount = tickets.filter(isActive).length;
  useEffect(() => {
    const old = document.title;
    document.title = `Active Tickets: ${activeCount}`;
    return () => {
      document.title = old;
    };
  }, [activeCount]);
  const filtered = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (statusFilter === "All" || t.status === statusFilter) &&
      (agentFilter === "All" ||
        (agentFilter === "unassigned"
          ? t.agentId === null
          : t.agentId === agentFilter)),
  );
  const visibleIds = new Set(filtered.map((t) => t.id));
  const hiddenCount = selectedIds.filter((id) => !visibleIds.has(id)).length;
  function resetForm() {
    setForm(blank);
    setEditingId(null);
  }
  function submit(e) {
    e.preventDefault();
    const title = form.title.trim();
    if (title.length < 5) {
      setMessage("العنوان يجب أن يحتوي على 5 أحرف على الأقل.");
      return;
    }
    if (editingId)
      setTickets((prev) =>
        prev.map((t) =>
          t.id === editingId ? { ...t, title, priority: form.priority } : t,
        ),
      );
    else
      setTickets((prev) => [
        ...prev,
        {
          id: `t${nextId.current++}`,
          title,
          priority: form.priority,
          status: "Open",
          agentId: null,
        },
      ]);
    setMessage(editingId ? "تم حفظ التعديل." : "تمت إضافة التذكرة.");
    resetForm();
  }
  function edit(t) {
    setEditingId(t.id);
    setForm({ title: t.title, priority: t.priority });
    inputRef.current?.focus();
  }
  function remove(id) {
    if (!window.confirm(`حذف التذكرة ${id}؟`)) return;
    setTickets((prev) => prev.filter((t) => t.id !== id));
    setSelectedIds((prev) => prev.filter((x) => x !== id));
    if (editingId === id) resetForm();
    setMessage("تم الحذف.");
  }
  function select(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }
  function assign() {
    const chosen = tickets.filter(
      (t) => selectedIds.includes(t.id) && isActive(t),
    );
    if (!chosen.length) {
      setMessage("حدد تذاكر نشطة أولاً.");
      return;
    }
    const agent = agents.find((a) => a.id === targetAgent);
    const extra = chosen.filter((t) => t.agentId !== targetAgent).length;
    const load = agentLoad(tickets, targetAgent);
    if (load + extra > agent.capacity) {
      setMessage(
        `لا توجد سعة كافية لدى ${agent.name}: المطلوب ${extra} إضافية، المتاح ${agent.capacity - load}. لم يتم تغيير أي تذكرة.`,
      );
      return;
    }
    const chosenIds = new Set(chosen.map((t) => t.id));
    setTickets((prev) =>
      prev.map((t) =>
        chosenIds.has(t.id) ? { ...t, agentId: targetAgent } : t,
      ),
    );
    setSelectedIds([]);
    setMessage("تم إسناد جميع التذاكر المحددة.");
  }
  function changeStatus(id, status) {
    const ticket = tickets.find((t) => t.id === id);
    if (!ticket) return;
    if (
      status === "Open" &&
      ticket.status === "Closed" &&
      ticket.agentId !== null
    ) {
      const agent = agents.find((a) => a.id === ticket.agentId);
      if (agentLoad(tickets, ticket.agentId) >= agent.capacity) {
        setMessage(`لا يمكن إعادة فتح ${id}: سعة ${agent.name} ممتلئة.`);
        return;
      }
    }
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    if (status === "Closed")
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    setMessage(`تم تغيير حالة ${id} إلى ${status}.`);
  }
  return (
    <div className="hw hw10" dir="rtl">
      <h2>10 — توزيع التذاكر على الفريق مع حدود للسعة</h2>
      <div className="hw-stats">
        <StatCard label="الإجمالي" value={tickets.length} />
        <StatCard label="النشطة" value={activeCount} />
        <StatCard label="المغلقة" value={tickets.length - activeCount} />
        <StatCard
          label="النشطة غير المسندة"
          value={
            tickets.filter((t) => isActive(t) && t.agentId === null).length
          }
        />
      </div>
      <Panel title="سعة الفريق">
        <div className="hw-agents">
          {report.map((a) => (
            <AgentCard key={a.id} agent={a} load={a.load} />
          ))}
        </div>
      </Panel>
      <Panel title={editingId ? `تعديل ${editingId}` : "إضافة تذكرة"}>
        <TicketForm
          {...{ form, setForm, editingId, inputRef }}
          onSubmit={submit}
          onCancel={resetForm}
          onFocus={() => inputRef.current?.focus()}
        />
      </Panel>
      {message && (
        <p className="hw-notice" role="status">
          {message}
        </p>
      )}
      <Panel title="البحث والفلترة">
        <div className="hw-filters">
          <label>
            بحث
            <input value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
          <label>
            الحالة
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">الكل</option>
              <option>Open</option>
              <option>Pending</option>
              <option>Closed</option>
            </select>
          </label>
          <label>
            الموظف
            <select
              value={agentFilter}
              onChange={(e) => setAgentFilter(e.target.value)}
            >
              <option value="All">الكل</option>
              <option value="unassigned">غير مسندة</option>
              {agents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Panel>
      <Panel title={`التذاكر (${filtered.length} نتيجة ظاهرة)`}>
        <div className="hw-bulk">
          <span>
            المحددة: {selectedIds.length} | المخفية بالفلترة: {hiddenCount}
          </span>
          <label>
            إسناد إلى
            <select
              value={targetAgent}
              onChange={(e) => setTargetAgent(e.target.value)}
            >
              {agents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
          <button onClick={assign}>إسناد المحدد</button>
          <button className="secondary" onClick={() => setSelectedIds([])}>
            مسح التحديد
          </button>
        </div>
        <TicketList
          {...{ agents, selectedIds }}
          tickets={filtered}
          onSelect={select}
          onEdit={edit}
          onDelete={remove}
          onStatus={changeStatus}
        />
      </Panel>
    </div>
  );
}
