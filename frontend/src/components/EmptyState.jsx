// Sleepy Kumo for when a list has nothing in it yet.
// She breathes slowly and little z's float up (styles in index.css).
export default function EmptyState({ text }) {
  return (
    <div className="empty">
      <div className="sleepy-kumo" aria-hidden="true">
        <span className="zzz z1">z</span>
        <span className="zzz z2">z</span>
        <span className="zzz z3">z</span>
        <img src="/kumo-ui/icons/empty-kumo.png" alt="" />
      </div>
      <p className="muted">{text}</p>
    </div>
  );
}
