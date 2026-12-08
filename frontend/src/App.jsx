import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Decks from './pages/Decks.jsx';
import DeckDetail from './pages/DeckDetail.jsx';
import Study from './pages/Study.jsx';
import Progress from './pages/Progress.jsx';

export default function App() {
  return (
    <Routes>
      {/* pages without the bottom nav */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* logged-in pages share the phone-style layout + bottom nav */}
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/decks" element={<Decks />} />
        <Route path="/decks/:deckId" element={<DeckDetail />} />
        <Route path="/decks/:deckId/study" element={<Study />} />
        <Route path="/progress" element={<Progress />} />
      </Route>
    </Routes>
  );
}
