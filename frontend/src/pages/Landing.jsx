import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';

// Home page ("/"): a little welcome with buttons to sign up or log in.
// It reuses the same notebook look as Login and Register.
export default function Landing() {
  const { token } = useAuth();

  // already logged in? skip the welcome and go to your decks
  if (token) return <Navigate to="/decks" />;

  return (
    <AuthLayout title="Welcome to Kumo Cards" subtitle="Make decks, add cards, and study with Kumo! ☁️">
      <div className="landing-buttons">
        <Link to="/register" className="btn">Get started</Link>
        <Link to="/login" className="btn secondary">I have an account</Link>
      </div>
    </AuthLayout>
  );
}
