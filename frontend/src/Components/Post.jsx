import { useState } from 'react';
import { request } from '../api';
import { timeAgo } from '../utils';
import Avatar from './Avatar';
import RichText from './RichText';

function Post({ post, user, onOpenProfile, onOpenThread, onDeleted }) {
  const [liked, setLiked] = useState(post.likes.includes(user.handle));
  const [likes, setLikes] = useState(post.likes.length);
  const [bookmarked, setBookmarked] = useState((post.bookmarks || []).includes(user.handle));
  const [reposted, setReposted] = useState((post.reposts || []).includes(user.handle));
  const [reposts, setReposts] = useState((post.reposts || []).length);
  const [deleted, setDeleted] = useState(false);

  async function toggleLike() {
    try {
      const updated = await request(`/posts/${post.id}/like`, { method: 'POST' });
      setLiked(updated.likes.includes(user.handle));
      setLikes(updated.likes.length);
    } catch (e) {
      console.error(e);
    }
  }

  async function toggleRepost() {
    try {
      const updated = await request(`/posts/${post.id}/repost`, { method: 'POST' });
      setReposted(updated.reposts.includes(user.handle));
      setReposts(updated.reposts.length);
    } catch (e) {
      console.error(e);
    }
  }

  async function toggleBookmark() {
    try {
      const updated = await request(`/posts/${post.id}/bookmark`, { method: 'POST' });
      setBookmarked(updated.bookmarks.includes(user.handle));
    } catch (e) {
      console.error(e);
    }
  }

  async function deletePost() {
    if (!window.confirm('Delete this post?')) return;
    try {
      await request(`/posts/${post.id}`, { method: 'DELETE' });
      setDeleted(true);
      if (onDeleted) onDeleted(post.id);
    } catch (e) {
      console.error(e);
    }
  }

  function openThread() {
    if (onOpenThread) onOpenThread(post.id);
  }

  if (deleted) return null;

  return (
    <article className="post">
      <Avatar name={post.name} handle={post.handle} />
      <div className="post-body">
        <div className="post-header">
          <span className="user-name link" onClick={() => onOpenProfile && onOpenProfile(post.handle)}>
            {post.name}
          </span>
          <span className="user-handle">@{post.handle}</span>
          <span className="user-handle">· {timeAgo(post.createdAt)}</span>
        </div>
        <p className="post-text clickable" onClick={openThread}>
          <RichText text={post.text} />
        </p>
        <div className="post-actions" style={{ maxWidth: 440 }}>
          <button className="action" onClick={openThread}>💬 {post.replyCount || 0}</button>
          <button
            className="action"
            style={reposted ? { color: '#00ba7c' } : undefined}
            onClick={toggleRepost}
          >
            🔁 {reposts}
          </button>
          <button className={liked ? 'action liked' : 'action'} onClick={toggleLike}>♥ {likes}</button>
          <button className={bookmarked ? 'action active' : 'action'} onClick={toggleBookmark}>
            {bookmarked ? '★' : '☆'}
          </button>
          <span className="action" style={{ cursor: 'default' }}>👁 {post.views || 0}</span>
          {post.handle === user.handle && (
            <button className="action" onClick={deletePost}>🗑</button>
          )}
        </div>
      </div>
    </article>
  );
}

export default Post;