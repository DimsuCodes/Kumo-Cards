import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { updateDeck, deleteDeck, createCard, updateCard, deleteCard } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDeck } from '../hooks/useDeck.js';
import Navbar from '../components/Navbar.jsx';
import CardItem from '../components/CardItem.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

// One deck: edit/delete the deck, and add/edit/delete its cards.
export default function DeckPage() {
  const { deckId } = useParams(); // the id from the address bar
  const { token } = useAuth();
  const navigate = useNavigate();
  const { deck, setDeck, cards, setCards, loading, error } = useDeck(deckId);

  const [actionError, setActionError] = useState('');

  // edit-deck form
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // new-card form
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  // ---- deck actions ----
  function startEditing() {
    setTitle(deck.title);
    setDescription(deck.description || '');
    setEditing(true);
  }

  async function handleSaveDeck(e) {
    e.preventDefault();
    try {
      const updated = await updateDeck(deckId, { title, description }, token);
      setDeck(updated);
      setEditing(false);
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDeleteDeck() {
    if (!window.confirm(`Delete "${deck.title}" and all its cards?`)) return;
    try {
      await deleteDeck(deckId, token);
      navigate('/decks');
    } catch (err) {
      setActionError(err.message);
    }
  }

  // ---- card actions ----
  async function handleAddCard(e) {
    e.preventDefault();
    try {
      const newCard = await createCard(deckId, { front, back }, token);
      setCards([...cards, newCard]);
      setFront('');
      setBack('');
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleUpdateCard(id, changes) {
    try {
      const updated = await updateCard(id, changes, token);
      setCards(cards.map((c) => (c._id === id ? updated : c))); // swap in the new version
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDeleteCard(id) {
    try {
      await deleteCard(id, token);
      setCards(cards.filter((c) => c._id !== id)); // keep every card except this one
    } catch (err) {
      setActionError(err.message);
    }
  }

  // ---- what the page shows ----
  if (loading) return (<><Navbar /><Loading text="Opening your deck..." /></>);
  if (error) return (<><Navbar /><ErrorBox message={error} /><Link to="/decks">Back to my decks</Link></>);

  const mastered = cards.filter((c) => c.status === 'Mastered').length;

  return (
    <>
      <Navbar />
      <Link to="/decks" className="back-link">
        <img src="/kumo-ui/icons/icon-back.png" alt="" /> My decks
      </Link>

      {/* deck header: view mode or edit mode */}
      {editing ? (
        <form className="box new-form" onSubmit={handleSaveDeck}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required aria-label="Deck title" />
          <input value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="Description" aria-label="Deck description" />
          <div className="row">
            <button type="submit">Save</button>
            <button type="button" className="secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="box deck-header">
          <div>
            <h1>{deck.title}</h1>
            <p className="muted">{deck.description || 'No description'}</p>
            <p><strong>{mastered}</strong> of <strong>{cards.length}</strong> cards mastered ⭐</p>
          </div>
          <div className="row">
            <button className="secondary icon-btn" onClick={startEditing}>
              <img src="/kumo-ui/icons/icon-edit.png" alt="" /> Edit
            </button>
            <button className="danger icon-btn" onClick={handleDeleteDeck}>
              <img src="/kumo-ui/icons/icon-delete.png" alt="" /> Delete deck
            </button>
          </div>
        </div>
      )}

      <ErrorBox message={actionError} />

      {/* new card form */}
      <form className="box new-form" onSubmit={handleAddCard}>
        <h3>Add a card</h3>
        <input placeholder="Front (question)" value={front} onChange={(e) => setFront(e.target.value)} required />
        <input placeholder="Back (answer)" value={back} onChange={(e) => setBack(e.target.value)} required />
        <button type="submit" className="icon-btn">
          <img src="/kumo-ui/icons/icon-add.png" alt="" /> Add card
        </button>
      </form>

      {/* the cards */}
      {cards.length === 0 ? (
        <EmptyState text="No cards yet. Add your first one above!" />
      ) : (
        <div className="card-list">
          {cards.map((card) => (
            <CardItem key={card._id} card={card} onUpdate={handleUpdateCard} onDelete={handleDeleteCard} />
          ))}
        </div>
      )}
    </>
  );
}
