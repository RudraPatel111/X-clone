import { useState } from 'react';
import { request } from '../api';
import { timeAgo } from '../utils';
import Avatar from './Avatar';
import RichText from './RichText';

function Post({ post, user, onOpenProfile, onOpenThread }) {
  const [liked, setLiked] = useState(post.likes.includes(user.handle));
  const [likes, setLikes] = useState(post.likes.length);
  const [bookmarked, setBookmarked] = useState(post.bookmarks.includes(user.handle));

  async function toggleLike() {
    try {
      const updated = await request(`/posts/${post.id}/like`, { method: 'POST' });
      setLiked(updated.likes.includes(user.handle));
      setLikes(updated.likes.length);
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

  function openThread() {
    if (onOpenThread) onOpenThread(post.id);
  }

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
        <div className="post-actions">
          <button className="action" onClick={openThread}>💬 {post.replyCount || 0}</button>
          <button className={liked ? 'action liked' : 'action'} onClick={toggleLike}>♥ {likes}</button>
          <button className={bookmarked ? 'action active' : 'action'} onClick={toggleBookmark}>
            {bookmarked ? '★' : '☆'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default Post;