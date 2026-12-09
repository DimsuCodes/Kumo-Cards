import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Top bar on the logged-in pages: logo + Log out button.
export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/decks" className="logo">
        <img src="/kumo-ui/icons/icon-logo.png" alt="" /> Kumo Cards
      </Link>
      <button className="secondary icon-btn" onClick={logout}>
        <img src="/kumo-ui/icons/icon-logout.png" alt="" /> Log out
      </button>
    </nav>
  );
}
