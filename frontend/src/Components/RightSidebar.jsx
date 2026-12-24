import { useState, useEffect, useContext } from 'react';
import { request } from '../api';
import { AppContext } from '../AppContext';
import Avatar from './Avatar';

const news = [
  { topic: 'Campus · Trending', title: 'Hackathon registrations are now open', keyword: 'hackathon' },
  { topic: 'Technology · Trending', title: 'Students pick up React for their first full-stack projects', keyword: 'react' },
  { topic: 'Campus · News', title: 'Clubs begin recruiting first-year students', keyword: 'campus' },
];

function RightSidebar({ onSearch }) {
  const { openProfile } = useContext(AppContext);
  const [trends, setTrends] = useState([]);
  const [people, setPeople] = useState([]);
  const [followed, setFollowed] = useState({});
  const [q, setQ] = useState('');

  useEffect(() => {
    request('/trends').then(setTrends).catch(console.error);
    request('/users/suggestions')
      .then((list) => {
        const me = localStorage.getItem('handle');
        setPeople(list.filter((s) => !s.followers.includes(me)).slice(0, 3));
      })
      .catch(console.error);
  }, []);

  function handleKey(e) {
    if (e.key === 'Enter' && q.trim()) onSearch(q.trim());
  }

  async function toggleFollow(person) {
    try {
      const res = await request(`/users/${person.id}/follow`, { method: 'POST' });
      setFollowed({ ...followed, [person.handle]: res.following });
    } catch (e) {
      console.error(e);
    }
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
        <h3 className="card-title">Today's News</h3>
        {news.map((n) => (
          <div key={n.title} className="trend" onClick={() => onSearch(n.keyword)}>
            <div className="trend-count">{n.topic}</div>
            <div className="news-title">{n.title}</div>
          </div>
        ))}
      </section>

      <section className="card">
        <h3 className="card-title">What's happening</h3>
        {trends.length === 0 && <div className="trend-count" style={{ padding: '0 16px 16px' }}>No trends yet.</div>}
        {trends.map((t, i) => (
          <div key={t.tag} className="trend" onClick={() => onSearch(t.tag)}>
            <div className="trend-count">{i + 1} · Trending</div>
            <div className="trend-tag">{t.tag}</div>
            <div className="trend-count">{t.count} {t.count === 1 ? 'post' : 'posts'}</div>
          </div>
        ))}
      </section>

      {people.length > 0 && (
        <section className="card">
          <h3 className="card-title">Who to follow</h3>
          {people.map((p) => (
            <div key={p.id} className="who-row">
              <div className="who-user" onClick={() => openProfile(p.handle)}>
                <Avatar name={p.name} handle={p.handle} />
                <div className="who-info">
                  <div className="user-name">{p.name}</div>
                  <div className="user-handle">@{p.handle}</div>
                </div>
              </div>
              <button
                className={followed[p.handle] ? 'post-btn small outline' : 'post-btn small'}
                onClick={() => toggleFollow(p)}
              >
                {followed[p.handle] ? 'Following' : 'Follow'}
              </button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default RightSidebar;