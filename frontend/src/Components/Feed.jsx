import { useState, useEffect } from 'react';
import Post from './Post';
import Composer from './Composer';
import { request } from '../api';

function Feed({ user, onOpenProfile, onOpenThread }) {
  const [posts, setPosts] = useState([]);
  const [tab, setTab] = useState('foryou');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    request(`/posts/feed?tab=${tab}`)
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [tab]);

  async function addPost(text) {
    try {
      const newPost = await request('/posts', {
        method: 'POST',
        body: JSON.stringify({ text }),
      });
      setPosts([newPost, ...posts]);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      <div className="tabs">
        <button className={tab === 'foryou' ? 'tab active-tab' : 'tab'} onClick={() => setTab('foryou')}>For you</button>
        <button className={tab === 'following' ? 'tab active-tab' : 'tab'} onClick={() => setTab('following')}>Following</button>
      </div>
      <Composer onPost={addPost} />
      {error && <p className="error">{error}</p>}
      {loading && <p style={{ padding: 24, textAlign: 'center', color: '#536471' }}>Loading...</p>}
      {!loading && posts.length === 0 && (
        <p style={{ padding: 32, textAlign: 'center', color: '#536471' }}>
          {tab === 'following'
            ? 'Follow some accounts and their posts will show up here.'
            : 'No posts yet. Be the first to post!'}
        </p>
      )}
      {posts.map((post) => (
        <Post key={post.id} post={post} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
      ))}
    </div>
  );
}

export default Feed;