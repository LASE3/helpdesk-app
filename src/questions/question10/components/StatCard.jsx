export default function StatCard({ label, value }) {
  return (
    <div className="hw-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
