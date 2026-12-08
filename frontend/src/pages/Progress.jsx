import { useEffect, useState } from 'react';
import ProgressRing from '../components/ProgressRing.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Kumo from '../components/Kumo.jsx';
import { getDecksWithCards, countMastered } from '../api.js';

export default function Progress() {
  const [decks, setDecks] = useState([]);

  useEffect(() => {
    getDecksWithCards().then(setDecks).catch(() => setDecks([]));
  }, []);

  const allCards = decks.flatMap((deck) => deck.cards);
  const count = (status) => allCards.filter((card) => card.status === status).length;
  const mastered = count('Mastered');
  const percent = allCards.length === 0 ? 0 : Math.round((mastered / allCards.length) * 100);

  return (
    <>
      <h1 className="page-title">Progress</h1>

      <div className="panel">
        <div className="ring-row">
          <ProgressRing percent={percent} />
          <Kumo mood={percent === 100 ? 'allMastered' : 'mastered'} size={110} />
        </div>
        <div className="stat-grid">
          <div className="stat status-New">{count('New')}<span>New</span></div>
          <div className="stat status-Learning">{count('Learning')}<span>Learning</span></div>
          <div className="stat status-Mastered">{mastered}<span>Mastered</span></div>
        </div>
      </div>

      <h2 style={{ fontSize: 18, margin: '18px 0 10px' }}>By deck</h2>
      {decks.length === 0 && <p className="muted">Make a deck to see your progress here.</p>}
      {decks.map((deck) => (
        <div key={deck._id} className="panel" style={{ marginBottom: 10 }}>
          <div className="row-between" style={{ fontWeight: 800, marginBottom: 6 }}>
            <span>{deck.title}</span>
            <span className="muted">{countMastered(deck.cards)} / {deck.cards.length}</span>
          </div>
          <ProgressBar value={countMastered(deck.cards)} max={deck.cards.length} />
        </div>
      ))}
    </>
  );
}
