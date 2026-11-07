export default function AgentCard({ agent, load }) {
  return (
    <div className="hw-agent">
      <strong>{agent.name}</strong>
      <span>
        النشطة: {load} / {agent.capacity}
      </span>
      <span>المتاح: {agent.capacity - load}</span>
    </div>
  );
}
