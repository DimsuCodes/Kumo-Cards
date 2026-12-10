import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import DeckPage from './pages/DeckPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/decks" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/decks/:deckId" element={<ProtectedRoute><DeckPage /></ProtectedRoute>} />
        {/* any other URL (like /nope) → back to the home page. Must be LAST */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
  );
}
