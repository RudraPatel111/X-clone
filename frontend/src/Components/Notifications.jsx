import { useState, useEffect } from 'react';
import { request } from '../api';

const messages = {
  like: 'liked your post',
  reply: 'replied to your post',
  follow: 'followed you',
  mention: 'mentioned you in a post',
  repost: 'reposted your post',
};

function Notifications({ onOpenProfile, onOpenThread }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    request('/notifications').then(setItems).catch(console.error);
  }, []);

  function open(n) {
    if (n.type === 'follow') onOpenProfile(n.from);
    else onOpenThread(n.postId);
  }

  return (
    <div>
      <h2 className="feed-title">Notifications</h2>
      {items.length === 0 && <p className="error" style={{ color: '#536471' }}>Nothing yet.</p>}
      {items.map((n) => (
        <div key={n.id} className="notif" onClick={() => open(n)}>
          <strong>@{n.from}</strong> {messages[n.type]}
          <div className="user-handle">{new Date(n.createdAt).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}

export default Notifications;