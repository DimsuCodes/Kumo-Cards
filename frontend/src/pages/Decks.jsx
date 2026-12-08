import { useEffect, useState } from 'react';
import { LuSearch, LuPlus } from 'react-icons/lu';
import DeckCard from '../components/DeckCard.jsx';
import Kumo from '../components/Kumo.jsx';
import { getDecksWithCards, createDeck, countMastered } from '../api.js';

// GET /api/decks to list, POST /api/decks to make a new one
export default function Decks() {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    getDecksWithCards()
      .then(setDecks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const shown = decks.filter((deck) => deck.title.toLowerCase().includes(search.toLowerCase()));

  const addDeck = async (event) => {
    event.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const deck = await createDeck(newTitle.trim());
      setDecks([...decks, { ...deck, cards: [] }]);
      setNewTitle('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1 className="page-title">My decks</h1>

      <label className="field">
        <LuSearch />
        <input placeholder="Search decks" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search decks" />
      </label>

      {error && <p className="error-text" role="alert">{error}</p>}
      {loading && <p className="muted" style={{ textAlign: 'center' }}>Loading your decks...</p>}

      {!loading && shown.length === 0 && (
        <div className="panel" style={{ textAlign: 'center', marginBottom: 12 }}>
          <Kumo mood="empty" size={100} />
          <p><strong>{decks.length === 0 ? 'No decks yet.' : 'No decks match that search.'}</strong> {decks.length === 0 && 'Make your first one below!'}</p>
        </div>
      )}

      {shown.map((deck, i) => (
        <DeckCard key={deck._id} deck={deck} colorIndex={i}
          mastered={countMastered(deck.cards)} total={deck.cards.length} />
      ))}

      <form onSubmit={addDeck} className="panel" style={{ marginTop: 6 }}>
        <label className="field" style={{ marginBottom: 10 }}>
          <input placeholder="New deck name" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} aria-label="New deck name" />
        </label>
        <button type="submit" className="btn btn-primary btn-full"><LuPlus /> Create new deck</button>
      </form>
    </>
  );
}
