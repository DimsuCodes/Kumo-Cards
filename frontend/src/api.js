// One place that talks to the Kumo backend.
// Every page uses these helpers instead of writing fetch() again and again.

// On Render, set VITE_API_URL to your backend address + /api
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// ---------- login state (saved in the browser) ----------

export function getToken() {
  return localStorage.getItem('kumoToken');
}

export function getUser() {
  const saved = localStorage.getItem('kumoUser');
  return saved ? JSON.parse(saved) : null;
}

export function saveLogin({ token, user }) {
  localStorage.setItem('kumoToken', token);
  localStorage.setItem('kumoUser', JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem('kumoToken');
  localStorage.removeItem('kumoUser');
}

// ---------- the one fetch helper ----------

// Sends a request with the wristband (token) attached.
// If the server says no, it throws an Error with the server's message.
async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) logout(); // wristband expired or fake: log out

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

// ---------- users ----------
export const register = (email, password) =>
  request('/users/register', { method: 'POST', body: { email, password } });

export const login = (email, password) =>
  request('/users/login', { method: 'POST', body: { email, password } });

// ---------- decks ----------
export const getDecks = () => request('/decks');
export const getDeck = (deckId) => request(`/decks/${deckId}`);
export const createDeck = (title) => request('/decks', { method: 'POST', body: { title } });
export const renameDeck = (deckId, title) => request(`/decks/${deckId}`, { method: 'PUT', body: { title } });
export const deleteDeck = (deckId) => request(`/decks/${deckId}`, { method: 'DELETE' });

// ---------- cards ----------
export const getCards = (deckId) => request(`/decks/${deckId}/cards`);
export const createCard = (deckId, card) => request(`/decks/${deckId}/cards`, { method: 'POST', body: card });
export const updateCard = (cardId, changes) => request(`/cards/${cardId}`, { method: 'PUT', body: changes });
export const deleteCard = (cardId) => request(`/cards/${cardId}`, { method: 'DELETE' });

// Loads every deck AND its cards, for pages that show stats (Home, Decks, Progress).
export async function getDecksWithCards() {
  const decks = await getDecks();
  return Promise.all(
    decks.map(async (deck) => ({ ...deck, cards: await getCards(deck._id) }))
  );
}

// Counts how many cards in a list are mastered.
export function countMastered(cards) {
  return cards.filter((card) => card.status === 'Mastered').length;
}
