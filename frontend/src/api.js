const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Sends a request. Adds the token if we have one. Throws the server's message on errors.
export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(API_URL + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = res.status; // 401 = not logged in / token expired
    throw error;
  }
  return data;
}

// ---- User ----
export const registerUser = (email, password) =>
  request('/users/register', { method: 'POST', body: { email, password } });
export const loginUser = (email, password) =>
  request('/users/login', { method: 'POST', body: { email, password } });

// ---- Decks ----
export const getDecks = (token) => request('/decks', { token });
export const getDeck = (id, token) => request(`/decks/${id}`, { token });
export const createDeck = (deck, token) => request('/decks', { method: 'POST', body: deck, token });
export const updateDeck = (id, deck, token) => request(`/decks/${id}`, { method: 'PUT', body: deck, token });
export const deleteDeck = (id, token) => request(`/decks/${id}`, { method: 'DELETE', token });

// ---- Cards ----
export const getCards = (deckId, token) => request(`/decks/${deckId}/cards`, { token });
export const createCard = (deckId, card, token) =>
  request(`/decks/${deckId}/cards`, { method: 'POST', body: card, token });
export const updateCard = (id, card, token) => request(`/cards/${id}`, { method: 'PUT', body: card, token });
export const deleteCard = (id, token) => request(`/cards/${id}`, { method: 'DELETE', token });
