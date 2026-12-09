import { useState } from 'react';
import { Link, useNavigate, } from 'react-router-dom';
import { registerUser } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Register() { 
  
  // email memory box
  const [email, setEmail] = useState('');

  // password memory box
  const [password, setPassword] = useState('');

  // error memory box
  const [error, setError] = useState('');

  // loading memory box.
  const [loading, setLoading] = useState(false);

  //---tools---

  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await registerUser(email, password);
      login(data.token);
      navigate('/decks');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <AuthLayout title="Create your account" subtitle="Start studying with Kumo today!">
      <form onSubmit={handleSubmit}>
        <div className="input-icon">
          <img src="/kumo-ui/login/icon-email.png" alt="" />
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-icon">
          <img src="/kumo-ui/login/icon-lock.png" alt="" />
          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Signing up...' : 'Sign up'}
        </button>

        {error && (
          <div className="error-box">
            <img src="/kumo-ui/faces/face-confused.png" alt="Kumo thinking" />
            <p className="error">{error}</p>
          </div>
        )}
      </form>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
