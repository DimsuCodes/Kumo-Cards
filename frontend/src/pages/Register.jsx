import { useState } from 'react';
import { Link, useNavigate, } from 'react-router-dom';
import { registerUser } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx'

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

    try {
      const data = await registerUser(email, password);
      login(data.token);
      navigate('/decks');
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <div className='box auth-box'>
      <img className="kumo-img" src="/kumo-ui/characters/kumo-wave-hat.png" alt="Kumo" />
      <h1>Create your account</h1>
      <p>Start studying with Kumo today!</p>
      <form onSubmit={handleSubmit}>

        <input
          type='email'
          value={email}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />


        <input
          type='password'
          value={password}
          placeholder='Password'
          onChange={(e) => setPassword(e.target.value)}
        />



        <button type="submit">Sign up</button>
        {error && (
          <div className="error-box">
            <img src="/kumo-ui/faces/face-confused.png" alt="Kumo thinking" />
            <p className="error">{error}</p>
          </div>
        )}
      </form>
      <p>Already have an account?<Link to='/login'> Login</Link></p>
    </div>
  )  
  
}


