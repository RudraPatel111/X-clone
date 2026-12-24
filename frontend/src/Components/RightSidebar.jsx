import { useState, useEffect } from 'react';
import { request } from '../api';

function RightSidebar({ onSearch }) {
  const [trends, setTrends] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    request('/trends').then(setTrends).catch(console.error);
  }, []);

  function handleKey(e) {
    if (e.key === 'Enter' && q.trim()) onSearch(q.trim());
  }

  return (
    <div>
      <input
        className="search-box"
        type="text"
        placeholder="Search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={handleKey}
      />
      <section className="card">
        <h3 className="card-title">What's happening</h3>
        {trends.map((t) => (
          <div key={t.tag} className="trend" onClick={() => onSearch(t.tag)}>
            <div className="trend-tag">{t.tag}</div>
            <div className="trend-count">{t.count} posts</div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default RightSidebar;