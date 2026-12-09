// Sleepy Kumo for when a list has nothing in it yet.
export default function EmptyState({ text }) {
  return (
    <div className="empty">
      <img src="/kumo-ui/icons/empty-kumo.png" alt="" width="180" />
      <p className="muted">{text}</p>
    </div>
  );
}
