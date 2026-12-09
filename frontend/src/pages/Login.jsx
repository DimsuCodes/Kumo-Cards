import { useState } from 'react';
import { Link, useNavigate, }from 'react-router-dom';
import {loginUser} from '../api.js';
import {useAuth} from '../context/AuthContext.jsx'

export default function Login() {
  // email memory box
  const [email, setEmail] = useState('');

  // password memory box
  const [password, setPassword] = useState('');

  // error memory box
  const [ error, setError] = useState('');

  // loading memory box.
  const [ loading, setLoading] = useState(false);

  //---tools---

  const navigate = useNavigate();
  const { login } = useAuth();


  return (
    <div className='box auth-box'>
      <img className="kumo-img" src="/kumo-ui/characters/kumo-wave-hat.png" alt="Kumo" />
      <h1>Welcome Back!</h1>
      <form>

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



        <button type="submit">Login</button>
      </form>
      <p>New here?<Link to='/register'> Sign up</Link></p>
    </div>
  )
}
