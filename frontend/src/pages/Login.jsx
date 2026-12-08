import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LuCloud, LuMail, LuLock } from 'react-icons/lu';
import Kumo from '../components/Kumo.jsx';
import { login, register, saveLogin } from '../api.js';

// One page for both: log in OR sign up (the link at the bottom switches).
export default function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = isSignup ? await register(email, password) : await login(email, password);
      saveLogin(data); // keep the wristband in the browser
      navigate('/home');
    } catch (err) {
      setError(err.message.includes('duplicate') ? 'That email already has an account.' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell" style={{ textAlign: 'center' }}>
      <span className="logo" style={{ justifyContent: 'center' }}><LuCloud /> Kumo Cards</span>
      <Kumo mood={error ? 'empty' : 'new'} size={150} />
      <h1 className="page-title">{isSignup ? 'Make an account' : 'Welcome back'}</h1>

      <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
        <label className="field">
          <LuMail />
          <input type="email" placeholder="you@email.com" value={email}
            onChange={(e) => setEmail(e.target.value)} required aria-label="Email" />
        </label>
        <label className="field">
          <LuLock />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} required aria-label="Password" />
        </label>
        {error && <p className="error-text" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
          {loading ? 'One moment...' : isSignup ? 'Sign up' : 'Log in'}
        </button>
      </form>

      <p className="muted" style={{ marginTop: 16 }}>
        {isSignup ? 'Already have an account? ' : 'New here? '}
        <button type="button" className="link-btn" onClick={() => { setIsSignup(!isSignup); setError(''); }}>
          <strong>{isSignup ? 'Log in' : 'Sign up'}</strong>
        </button>
      </p>
    </div>
  );
}
