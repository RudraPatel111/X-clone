import { useState, useEffect } from 'react';
import Post from './Post';
import { request } from '../api';

function Bookmarks({ user }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    request('/posts/bookmarks').then(setPosts).catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="feed-title">Bookmarks</h2>
      {posts.length === 0 && <p className="error" style={{ color: '#536471' }}>No bookmarks yet.</p>}
      {posts.map((post) => (
        <Post key={post.id} post={post} user={user} />
      ))}
    </div>
  );
}

export default Bookmarks;