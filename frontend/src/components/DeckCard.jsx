import { Link } from 'react-router-dom';

// One deck tile on the Dashboard. Click it to open the deck.
export default function DeckCard({ deck }) {
  return (
    <Link to={`/decks/${deck._id}`} className="box deck-card">
      <img src="/kumo-ui/icons/icon-decks-new.png" alt="" width="56" />
      <h3>{deck.title}</h3>
      <p className="muted">{deck.description || 'No description'}</p>
    </Link>
  );
}
