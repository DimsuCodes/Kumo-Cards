// Little colored pill for a card's status: New, Learning, or Mastered
export default function StatusBadge({ status }) {
  return <span className={`badge status-${status}`}>{status}</span>;
}
