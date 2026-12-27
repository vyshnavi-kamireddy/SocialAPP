import { useState } from 'react';
import { api } from './api';

export default function Auth({ onLogin }) {
  const [signup, setSignup] = useState(false);
  const [form, setForm] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setError('');
    try { onLogin(await api(signup ? '/signup' : '/login', form)); }
    catch (err) { setError(err.message); setBusy(false); }
  };
  const field = (name, type, label) => (
    <input type={type} placeholder={label} aria-label={label} required
      onChange={e => setForm({ ...form, [name]: e.target.value })} />
  );

  return (
    <form className="card auth" onSubmit={submit}>
      <h1>{signup ? 'Create account' : 'Log in'}</h1>
      {signup && field('username', 'text', 'Username')}
      {field('email', 'email', 'Email')}
      {field('password', 'password', 'Password')}
      {error && <p className="error">{error}</p>}
      <button className="primary" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Sign up' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => { setSignup(!signup); setError(''); }}>
        {signup ? 'I already have an account' : 'New here? Sign up'}
      </button>
    </form>
  );
}
