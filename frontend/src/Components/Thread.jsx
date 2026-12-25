import { useState, useEffect } from 'react';
import Post from './Post';
import Composer from './Composer';
import { request } from '../api';

function Thread({ postId, user, onOpenProfile, onOpenThread, onBack }) {
  const [thread, setThread] = useState(null);
  const [error, setError] = useState('');

  async function load(countView) {
    try {
      const path = countView ? `/posts/${postId}` : `/posts/${postId}?noview=1`;
      setThread(await request(path));
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load(true);
  }, [postId]);

  async function addReply(text) {
    try {
      await request(`/posts/${postId}/reply`, { method: 'POST', body: JSON.stringify({ text }) });
      load(false);
    } catch (e) {
      setError(e.message);
    }
  }

  if (!thread) return <p className="error">{error || 'Loading...'}</p>;

  return (
    <div>
      <div className="thread-head">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="thread-title">Post</h2>
      </div>
      <Post
        key={thread.id}
        post={thread}
        user={user}
        onOpenProfile={onOpenProfile}
        onDeleted={onBack}
      />
      <Composer onPost={addReply} placeholder="Post your reply" />
      {error && <p className="error">{error}</p>}
      {thread.replies.map((r) => (
        <Post key={r.id} post={r} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
      ))}
    </div>
  );
}

export default Thread;