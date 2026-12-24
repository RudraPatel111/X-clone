import { useState, useEffect } from 'react';
import Post from './Post';
import Composer from './Composer';
import { request } from '../api';

function Feed({ user, onOpenProfile, onOpenThread }) {
  const [posts, setPosts] = useState([]);
  const [tab, setTab] = useState('foryou');
  const [error, setError] = useState('');

  useEffect(() => {
    request(`/posts/feed?tab=${tab}`)
      .then(setPosts)
      .catch((e) => setError(e.message));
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
      {posts.map((post) => (
        <Post key={post.id} post={post} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
      ))}
    </div>
  );
}

export default Feed;