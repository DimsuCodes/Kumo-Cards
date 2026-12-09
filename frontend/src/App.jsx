import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import DeckPage from './pages/DeckPage.jsx';

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<Navigate to="/decks" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/decks" element={<Dashboard />} />
        <Route path="/decks/:deckId" element={<DeckPage />} />
      </Routes>
    </main>
  );
}
