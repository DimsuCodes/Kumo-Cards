import { Outlet, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { LuHouse, LuLayers, LuChartColumn, LuLogOut, LuPlus } from 'react-icons/lu';
import { getToken, logout } from '../api.js';

// Wraps every logged-in page: a phone-width column + the bottom nav bar.
// No wristband? Send them to the login page.
export default function AppLayout() {
  const navigate = useNavigate();

  if (!getToken()) return <Navigate to="/login" replace />;

  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <Outlet />

      <nav className="bottom-nav">
        <NavLink to="/home" className={linkClass}><LuHouse />Home</NavLink>
        <NavLink to="/decks" className={linkClass} end><LuLayers />Decks</NavLink>
        <button className="nav-add" aria-label="Create new deck" onClick={() => navigate('/decks')}>
          <LuPlus />
        </button>
        <NavLink to="/progress" className={linkClass}><LuChartColumn />Progress</NavLink>
        <button className="nav-link" onClick={handleLogout}><LuLogOut />Log out</button>
      </nav>
    </div>
  );
}
