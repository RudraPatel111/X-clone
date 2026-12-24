import { useState } from 'react';
import { request } from '../api';

function Login({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit() {
    try {
      const path = mode === 'login' ? '/auth/login' : '/auth/signup';
      const user = await request(path, {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      onLogin(user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>X</h1>
        <h2>{mode === 'login' ? 'Log in' : 'Create your account'}</h2>
        <input className="login-input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input className="login-input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button className="post-btn" onClick={handleSubmit}>
          {mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
        <p className="switch" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
          {mode === 'login' ? "Don't have an account? Sign up" : 'Have an account? Log in'}
        </p>
      </div>
    </div>
  );
}

export default Login;