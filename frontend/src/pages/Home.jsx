import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuLayers, LuPlay, LuChartColumn, LuPlus, LuTarget } from 'react-icons/lu';
import WeatherCard from '../components/WeatherCard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { mockWeather } from '../data/mockData.js';
import { getUser, getDecksWithCards, countMastered } from '../api.js';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Home() {
  const user = getUser();
  const name = user?.email.split('@')[0] || 'friend';
  const [decks, setDecks] = useState([]);

  useEffect(() => {
    getDecksWithCards().then(setDecks).catch(() => setDecks([]));
  }, []);

  const allCards = decks.flatMap((deck) => deck.cards);
  const mastered = countMastered(allCards);
  const firstDeck = decks[0];

  return (
    <>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>
        {greeting()}, {name}!
      </h1>

      <WeatherCard weather={mockWeather} />

      <div className="panel" style={{ margin: '16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontWeight: 800 }}>
          <span><LuTarget /> Cards mastered</span>
          <span className="muted">{mastered} / {allCards.length}</span>
        </div>
        <ProgressBar value={mastered} max={allCards.length} />
      </div>

      <div className="tile-grid">
        <Link to="/decks" className="tile tile-blue"><LuLayers />My decks</Link>
        <Link to={firstDeck ? `/decks/${firstDeck._id}/study` : '/decks'} className="tile tile-purple"><LuPlay />Study</Link>
        <Link to="/progress" className="tile tile-mint"><LuChartColumn />Progress</Link>
        <Link to="/decks" className="tile tile-pink"><LuPlus />New deck</Link>
      </div>
    </>
  );
}
