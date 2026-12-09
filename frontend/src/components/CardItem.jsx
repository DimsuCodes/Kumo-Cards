import { useState } from 'react';

const STATUSES = ['New', 'Learning', 'Mastered'];

// One flashcard: shows front/back, change status, edit, or delete.
export default function CardItem({ card, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [front, setFront] = useState(card.front);
  const [back, setBack] = useState(card.back);

  function handleSave(e) {
    e.preventDefault();
    onUpdate(card._id, { front, back });
    setEditing(false);
  }

  if (editing) {
    return (
      <form className="box card-item" onSubmit={handleSave}>
        <input value={front} onChange={(e) => setFront(e.target.value)} required />
        <input value={back} onChange={(e) => setBack(e.target.value)} required />
        <div className="row">
          <button type="submit">Save</button>
          <button type="button" className="secondary" onClick={() => setEditing(false)}>Cancel</button>
        </div>
      </form>
    );
  }

  return (
    <div className="box card-item">
      <div className="card-text">
        <h3>{card.front}</h3>
        <p className="muted">{card.back}</p>
      </div>
      <div className="row">
        <img className="status-icon" src={`/kumo-ui/icons/status-${card.status.toLowerCase()}.png`} alt="" />
        <select
          value={card.status}
          onChange={(e) => onUpdate(card._id, { status: e.target.value })}
          aria-label="Card status"
        >
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button className="secondary icon-btn" onClick={() => setEditing(true)} aria-label="Edit card">
          <img src="/kumo-ui/icons/icon-edit.png" alt="" />
        </button>
        <button className="danger icon-btn" onClick={() => onDelete(card._id)} aria-label="Delete card">
          <img src="/kumo-ui/icons/icon-delete.png" alt="" />
        </button>
      </div>
    </div>
  );
}
