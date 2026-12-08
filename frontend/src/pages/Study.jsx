import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import Flashcard from '../components/Flashcard.jsx';
import StatusButtons from '../components/StatusButtons.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Kumo from '../components/Kumo.jsx';
import { getDeck, getCards, updateCard } from '../api.js';

// Loads cards with GET /api/decks/:deckId/cards
// and saves a status with PUT /api/cards/:cardId { status }
export default function Study() {
  const { deckId } = useParams();
  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getDeck(deckId), getCards(deckId)])
      .then(([deckData, cardData]) => {
        setDeck(deckData);
        setCards(cardData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [deckId]);

  if (loading) return <p className="muted" style={{ textAlign: 'center' }}>Loading cards...</p>;

  if (!deck || cards.length === 0) {
    return (
      <div className="panel" style={{ textAlign: 'center' }}>
        <Kumo mood="empty" size={110} />
        <p><strong>{error || 'This deck has no cards yet.'}</strong></p>
        <Link to={deck ? `/decks/${deckId}` : '/decks'} className="btn btn-secondary" style={{ marginTop: 12 }}>
          {deck ? 'Add cards' : 'Back to decks'}
        </Link>
      </div>
    );
  }

  const card = cards[index];

  const goTo = (newIndex) => {
    setFlipped(false);
    setIndex((newIndex + cards.length) % cards.length);
  };

  const pickStatus = async (status) => {
    const before = cards;
    setCards(cards.map((c) => (c._id === card._id ? { ...c, status } : c))); // show it right away
    try {
      await updateCard(card._id, { status });
      setError('');
    } catch (err) {
      setCards(before); // save failed: put it back
      setError(err.message);
    }
  };

  return (
    <>
      <div className="row-between" style={{ fontWeight: 800, marginBottom: 8 }}>
        <Link to={`/decks/${deckId}`} aria-label="Back to deck"><LuChevronLeft size={26} /></Link>
        <span style={{ fontSize: 20 }}>{deck.title}</span>
        <span className="muted">{index + 1} / {cards.length}</span>
      </div>
      <div style={{ marginBottom: 16 }}>
        <ProgressBar value={index + 1} max={cards.length} />
      </div>

      <Flashcard front={card.front} back={card.back} flipped={flipped} onFlip={() => setFlipped(!flipped)} />

      {error && <p className="error-text" role="alert">{error}</p>}
      <p className="muted" style={{ textAlign: 'center', marginBottom: 8 }}>How well do you know it?</p>
      <StatusButtons current={card.status} onPick={pickStatus} />

      <div className="row-between" style={{ marginTop: 16 }}>
        <button className="btn btn-secondary" onClick={() => goTo(index - 1)}><LuChevronLeft /> Back</button>
        <button className="btn btn-primary" onClick={() => goTo(index + 1)}>Next <LuChevronRight /></button>
      </div>
    </>
  );
}
