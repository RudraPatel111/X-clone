import { useState, useEffect } from 'react';
import { request } from '../api';

function Onboarding({ user, onDone }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(user.name);
  const [handle, setHandle] = useState(user.handle);
  const [bio, setBio] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [picked, setPicked] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    request('/users/suggestions').then(setSuggestions).catch(console.error);
  }, []);

  function togglePick(h) {
    setPicked(picked.includes(h) ? picked.filter((x) => x !== h) : [...picked, h]);
  }

  function next() {
    if (!name.trim() || !handle.trim()) {
      setError('Name and handle are required');
      return;
    }
    setError('');
    setStep(2);
  }

  async function finish() {
    try {
      const updated = await request('/users/onboarding', {
        method: 'PUT',
        body: JSON.stringify({ name, handle, bio, follow: picked }),
      });
      onDone(updated);
    } catch (e) {
      setError(e.message);
      setStep(1);
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>X</h1>
        {step === 1 && (
          <>
            <h2>Create your profile</h2>
            <input className="login-input" placeholder="Display name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="login-input" placeholder="@handle" value={handle} onChange={(e) => setHandle(e.target.value)} />
            <textarea className="login-input" placeholder="Bio (max 160 characters)" maxLength={160} value={bio} onChange={(e) => setBio(e.target.value)} />
            {error && <p className="error">{error}</p>}
            <button className="post-btn" onClick={next}>Next</button>
          </>
        )}
        {step === 2 && (
          <>
            <h2>Who to follow</h2>
            {suggestions.map((s) => (
              <div key={s.id} className="suggest">
                <div>
                  <div className="user-name">{s.name}</div>
                  <div className="user-handle">@{s.handle}</div>
                </div>
                <button className="post-btn small" onClick={() => togglePick(s.handle)}>
                  {picked.includes(s.handle) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
            {error && <p className="error">{error}</p>}
            <button className="post-btn" onClick={finish}>Finish</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Onboarding;