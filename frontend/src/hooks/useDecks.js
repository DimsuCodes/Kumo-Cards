import { useEffect, useState } from 'react';
import { getDecks } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

// Custom hook: loads MY decks, and tracks loading + error for the page.
export function useDecks() {
  const { token, logout } = useAuth();
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDecks(token)
      .then((data) => setDecks(data))
      .catch((err) => {
        if (err.status === 401) logout(); // token expired → back to login
        else setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [token, logout]);

  return { decks, setDecks, loading, error };
}
