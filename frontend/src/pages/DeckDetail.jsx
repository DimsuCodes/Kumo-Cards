import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { LuChevronLeft, LuPlay, LuPlus, LuPencil, LuTrash2, LuCheck, LuX } from 'react-icons/lu';
import StatusBadge from '../components/StatusBadge.jsx';
import Kumo from '../components/Kumo.jsx';
import { getDeck, getCards, renameDeck, deleteDeck, createCard, updateCard, deleteCard } from '../api.js';

// One deck: rename/delete it, and add, edit, or delete its cards.
export default function DeckDetail() {
  const { deckId } = useParams();
  const navigate = useNavigate();

  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // rename form
  const [editingTitle, setEditingTitle] = useState(false);
  const [title, setTitle] = useState('');

  // new card form
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  // editing one card
  const [editId, setEditId] = useState(null);
  const [editFront, setEditFront] = useState('');
  const [editBack, setEditBack] = useState('');

  useEffect(() => {
    Promise.all([getDeck(deckId), getCards(deckId)])
      .then(([deckData, cardData]) => {
        setDeck(deckData);
        setTitle(deckData.title);
        setCards(cardData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [deckId]);

  const saveTitle = async (event) => {
    event.preventDefault();
    try {
      const updated = await renameDeck(deckId, title.trim());
      setDeck(updated);
      setEditingTitle(false);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const removeDeck = async () => {
    if (!window.confirm(`Delete "${deck.title}" and all its cards?`)) return;
    try {
      await deleteDeck(deckId);
      navigate('/decks');
    } catch (err) {
      setError(err.message);
    }
  };

  const addCard = async (event) => {
    event.preventDefault();
    if (!front.trim() || !back.trim()) return;
    try {
      const card = await createCard(deckId, { front: front.trim(), back: back.trim() });
      setCards([...cards, card]);
      setFront('');
      setBack('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (card) => {
    setEditId(card._id);
    setEditFront(card.front);
    setEditBack(card.back);
  };

  const saveEdit = async (event) => {
    event.preventDefault();
    try {
      const updated = await updateCard(editId, { front: editFront.trim(), back: editBack.trim() });
      setCards(cards.map((c) => (c._id === editId ? updated : c)));
      setEditId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const removeCard = async (cardId) => {
    try {
      await deleteCard(cardId);
      setCards(cards.filter((c) => c._id !== cardId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="muted" style={{ textAlign: 'center' }}>Loading deck...</p>;

  if (!deck) {
    return (
      <div className="panel" style={{ textAlign: 'center' }}>
        <Kumo mood="empty" size={110} />
        <p><strong>{error || 'Deck not found.'}</strong></p>
        <Link to="/decks" className="btn btn-secondary" style={{ marginTop: 12 }}>Back to decks</Link>
      </div>
    );
  }

  return (
    <>
      <div className="row-between" style={{ marginBottom: 8 }}>
        <Link to="/decks" aria-label="Back to decks"><LuChevronLeft size={26} /></Link>
        {editingTitle ? (
          <form onSubmit={saveTitle} className="row-between" style={{ gap: 6, flex: 1, margin: '0 8px' }}>
            <input className="inline-input" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Deck name" autoFocus />
            <button type="submit" className="icon-btn" aria-label="Save name"><LuCheck /></button>
            <button type="button" className="icon-btn" aria-label="Cancel" onClick={() => { setEditingTitle(false); setTitle(deck.title); }}><LuX /></button>
          </form>
        ) : (
          <h1 className="page-title" style={{ margin: 0 }}>{deck.title}</h1>
        )}
        <span style={{ display: 'flex', gap: 4 }}>
          {!editingTitle && <button className="icon-btn" aria-label="Rename deck" onClick={() => setEditingTitle(true)}><LuPencil /></button>}
          <button className="icon-btn danger" aria-label="Delete deck" onClick={removeDeck}><LuTrash2 /></button>
        </span>
      </div>

      {error && <p className="error-text" role="alert">{error}</p>}

      {cards.length > 0 ? (
        <Link to={`/decks/${deckId}/study`} className="btn btn-primary btn-full" style={{ marginBottom: 14 }}>
          <LuPlay /> Study {cards.length} {cards.length === 1 ? 'card' : 'cards'}
        </Link>
      ) : (
        <div className="panel" style={{ textAlign: 'center', marginBottom: 14 }}>
          <Kumo mood="writing" size={100} />
          <p><strong>No cards yet.</strong> Add your first one below!</p>
        </div>
      )}

      {cards.map((card) => (
        <div key={card._id} className="panel card-row">
          {editId === card._id ? (
            <form onSubmit={saveEdit} style={{ width: '100%' }}>
              <label className="field" style={{ marginBottom: 8 }}>
                <input value={editFront} onChange={(e) => setEditFront(e.target.value)} aria-label="Front" required />
              </label>
              <label className="field" style={{ marginBottom: 8 }}>
                <input value={editBack} onChange={(e) => setEditBack(e.target.value)} aria-label="Back" required />
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <div className="card-text">
                <strong>{card.front}</strong>
                <span className="muted">{card.back}</span>
              </div>
              <StatusBadge status={card.status} />
              <button className="icon-btn" aria-label={`Edit card ${card.front}`} onClick={() => startEdit(card)}><LuPencil /></button>
              <button className="icon-btn danger" aria-label={`Delete card ${card.front}`} onClick={() => removeCard(card._id)}><LuTrash2 /></button>
            </>
          )}
        </div>
      ))}

      <form onSubmit={addCard} className="panel" style={{ marginTop: 6 }}>
        <label className="field" style={{ marginBottom: 8 }}>
          <input placeholder="Front (question)" value={front} onChange={(e) => setFront(e.target.value)} aria-label="New card front" />
        </label>
        <label className="field" style={{ marginBottom: 10 }}>
          <input placeholder="Back (answer)" value={back} onChange={(e) => setBack(e.target.value)} aria-label="New card back" />
        </label>
        <button type="submit" className="btn btn-primary btn-full"><LuPlus /> Add card</button>
      </form>
    </>
  );
}
