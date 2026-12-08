import { Link } from 'react-router-dom';
import { LuLayers, LuChevronRight } from 'react-icons/lu';
import ProgressBar from './ProgressBar.jsx';

// 3 pastel colors; each deck gets one based on its place in the list
const colors = [
  { bg: '#dceeff', fg: '#378add', bar: '#6fb6ff' },
  { bg: '#ddf7f0', fg: '#1d9e75', bar: '#5dcaa5' },
  { bg: '#ffe6ef', fg: '#d4537e', bar: '#ed93b1' },
];

// One row in "My decks". Clicking it opens that deck's page.
export default function DeckCard({ deck, mastered, total, colorIndex = 0 }) {
  const color = colors[colorIndex % colors.length];

  return (
    <Link to={`/decks/${deck._id}`} className="panel deck-card">
      <div className="deck-icon" style={{ background: color.bg, color: color.fg }}>
        <LuLayers />
      </div>
      <div className="deck-info">
        <h3>{deck.title}</h3>
        <p className="muted">{mastered} / {total} mastered</p>
        <ProgressBar value={mastered} max={total} color={color.bar} />
      </div>
      <LuChevronRight />
    </Link>
  );
}
