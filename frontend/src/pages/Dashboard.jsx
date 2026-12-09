import { useState } from 'react';
import { createDeck } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDecks } from '../hooks/useDecks.js';
import Navbar from '../components/Navbar.jsx';
import DeckCard from '../components/DeckCard.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import Loading from '../components/Loading.jsx';
import EmptyState from '../components/EmptyState.jsx';

// Dashboard: all MY decks + a form to make a new one.
export default function Dashboard() {
  const { token } = useAuth();
  const { decks, setDecks, loading, error } = useDecks();

  // memory boxes for the "new deck" form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    setFormError('');
    try {
      const newDeck = await createDeck({ title, description }, token);
      setDecks([...decks, newDeck]); // add it to the list without reloading
      setTitle('');
      setDescription('');
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Navbar />
      <h1>My Decks</h1>

      {/* new deck form */}
      <form className="box new-form" onSubmit={handleCreate}>
        <input placeholder="Deck title (like Spanish Words)" value={title}
          onChange={(e) => setTitle(e.target.value)} required />
        <input placeholder="Description (optional)" value={description}
          onChange={(e) => setDescription(e.target.value)} />
        <button type="submit" className="icon-btn" disabled={saving}>
          <img src="/kumo-ui/icons/icon-add.png" alt="" /> {saving ? 'Adding...' : 'Add deck'}
        </button>
        <ErrorBox message={formError} />
      </form>

      {/* the list: loading → error → empty → decks */}
      {loading ? (
        <Loading text="Loading your decks..." />
      ) : error ? (
        <ErrorBox message={error} />
      ) : decks.length === 0 ? (
        <EmptyState text="No decks yet. Make your first one above!" />
      ) : (
        <div className="grid">
          {decks.map((deck) => <DeckCard key={deck._id} deck={deck} />)}
        </div>
      )}
    </>
  );
}
