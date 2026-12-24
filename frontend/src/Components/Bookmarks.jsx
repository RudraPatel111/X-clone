import { useState, useEffect } from 'react';
import Post from './Post';
import { request } from '../api';

function Bookmarks({ user, onOpenProfile, onOpenThread }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request('/posts/bookmarks')
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="feed-title">Bookmarks</h2>
      {loading && <p style={{ padding: 24, textAlign: 'center', color: '#536471' }}>Loading...</p>}
      {!loading && posts.length === 0 && (
        <p style={{ padding: 32, textAlign: 'center', color: '#536471' }}>
          You haven't bookmarked anything yet. Tap the star on a post to save it.
        </p>
      )}
      {posts.map((post) => (
        <Post key={post.id} post={post} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
      ))}
    </div>
  );
}

export default Bookmarks;