const STATUSES = ['New', 'Learning', 'Mastered'];

// The 3 buttons under a flashcard. onPick gets called with the status the user chose.
export default function StatusButtons({ current, onPick }) {
  return (
    <div className="status-buttons">
      {STATUSES.map((status) => (
        <button
          key={status}
          className={`status-${status} ${current === status ? 'picked' : ''}`}
          onClick={() => onPick(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
