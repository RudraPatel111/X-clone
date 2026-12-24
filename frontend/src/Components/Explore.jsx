import { useState, useEffect } from 'react';
import Post from './Post';
import { request } from '../api';

function Explore({ user, initialQuery, onOpenProfile, onOpenThread }) {
  const [q, setQ] = useState(initialQuery || '');
  const [results, setResults] = useState(null);

  async function runSearch(term) {
    if (!term.trim()) {
      setResults(null);
      return;
    }
    try {
      setResults(await request(`/search?q=${encodeURIComponent(term)}`));
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    setQ(initialQuery || '');
    runSearch(initialQuery || '');
  }, [initialQuery]);

  return (
    <div>
      <h2 className="feed-title">Explore</h2>
      <div style={{ padding: 12 }}>
        <input
          className="search-box"
          placeholder="Search users and posts, then press Enter"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && runSearch(q)}
        />
      </div>
      {results && (
        <div>
          <h3 className="section-title">People</h3>
          {results.users.length === 0 && <p className="error" style={{ color: '#536471' }}>No users found.</p>}
          {results.users.map((u) => (
            <div key={u.id} className="notif" onClick={() => onOpenProfile(u.handle)}>
              <strong>{u.name}</strong> <span className="user-handle">@{u.handle}</span>
            </div>
          ))}
          <h3 className="section-title">Posts</h3>
          {results.posts.length === 0 && <p className="error" style={{ color: '#536471' }}>No posts found.</p>}
          {results.posts.map((p) => (
            <Post key={p.id} post={p} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Explore;