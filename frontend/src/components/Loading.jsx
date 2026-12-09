// Floating Kumo while we wait for the backend.
export default function Loading({ text = 'Loading...' }) {
  return (
    <div className="empty">
      <img className="float" src="/kumo-ui/mini/mini-content.png" alt="" width="70" />
      <p className="muted">{text}</p>
    </div>
  );
}
