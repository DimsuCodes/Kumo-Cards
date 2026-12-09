// Thinking Kumo + red message. Only shows when there is a message.
export default function ErrorBox({ message }) {
  if (!message) return null;
  return (
    <div className="error-box">
      <img src="/kumo-ui/faces/face-confused.png" alt="Kumo thinking" />
      <p className="error">{message}</p>
    </div>
  );
}
