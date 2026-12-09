import { useEffect, useState } from 'react';
import { getDeck, getCards } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

// Custom hook: loads ONE deck and its cards at the same time.
export function useDeck(deckId) {
  const { token, logout } = useAuth();
  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getDeck(deckId, token), getCards(deckId, token)])
      .then(([deckData, cardData]) => {
        setDeck(deckData);
        setCards(cardData);
      })
      .catch((err) => {
        if (err.status === 401) logout();
        else setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [deckId, token, logout]);

  return { deck, setDeck, cards, setCards, loading, error };
}
