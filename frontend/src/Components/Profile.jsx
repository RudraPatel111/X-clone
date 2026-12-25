import { useState, useEffect } from 'react';
import Post from './Post';
import Avatar from './Avatar';
import { request } from '../api';

function Profile({ handle, user, onOpenProfile, onOpenThread, onProfileUpdate }) {
  const [profile, setProfile] = useState(null);
  const [following, setFollowing] = useState(false);
  const [followers, setFollowers] = useState(0);
  const [tab, setTab] = useState('posts');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setProfile(null);
    setTab('posts');
    setEditing(false);
    request(`/users/${handle}`)
      .then((p) => {
        setProfile(p);
        setFollowing(p.followers.includes(user.handle));
        setFollowers(p.followers.length);
      })
      .catch(console.error);
  }, [handle]);

  async function toggleFollow() {
    try {
      const res = await request(`/users/${profile.id}/follow`, { method: 'POST' });
      setFollowing(res.following);
      setFollowers(res.followerCount);
    } catch (e) {
      console.error(e);
    }
  }

  function startEdit() {
    setEditName(profile.name);
    setEditBio(profile.bio);
    setError('');
    setEditing(true);
  }

  async function saveEdit() {
    try {
      const updated = await request('/users/profile', {
        method: 'PUT',
        body: JSON.stringify({ name: editName, bio: editBio }),
      });
      setProfile({ ...profile, name: updated.name, bio: updated.bio });
      onProfileUpdate(updated);
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }

  if (!profile) {
    return <p style={{ padding: 24, textAlign: 'center', color: '#536471' }}>Loading...</p>;
  }

  const isMe = profile.handle === user.handle;
  const lists = { posts: profile.posts, replies: profile.replies, likes: profile.likedPosts };
  const emptyText = {
    posts: 'No posts yet.',
    replies: 'No replies yet.',
    likes: 'No liked posts yet.',
  };
  const shown = lists[tab];

  return (
    <div>
      <h2 className="feed-title">{profile.name}</h2>
      <div className="profile-head">
        <Avatar name={profile.name} handle={profile.handle} big />
        <div className="profile-info">
          {!editing && (
            <>
              <div className="user-name">{profile.name}</div>
              <div className="user-handle">@{profile.handle}</div>
              <p>{profile.bio || 'No bio yet.'}</p>
              <div className="user-handle">
                Joined {new Date(profile.joinedAt).toLocaleDateString()} · {profile.following.length} Following · {followers} Followers
              </div>
            </>
          )}
          {editing && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                className="login-input"
                placeholder="Display name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <textarea
                className="login-input"
                placeholder="Bio (max 160 characters)"
                maxLength={160}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
              />
              {error && <p className="error" style={{ margin: 0 }}>{error}</p>}
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="post-btn small" onClick={saveEdit}>Save</button>
                <button className="post-btn small outline" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
        {!isMe && (
          <button className="post-btn small" onClick={toggleFollow}>
            {following ? 'Unfollow' : 'Follow'}
          </button>
        )}
        {isMe && !editing && (
          <button className="post-btn small outline" onClick={startEdit}>Edit profile</button>
        )}
      </div>
      <div className="tabs" style={{ position: 'static' }}>
        <button className={tab === 'posts' ? 'tab active-tab' : 'tab'} onClick={() => setTab('posts')}>Posts</button>
        <button className={tab === 'replies' ? 'tab active-tab' : 'tab'} onClick={() => setTab('replies')}>Replies</button>
        <button className={tab === 'likes' ? 'tab active-tab' : 'tab'} onClick={() => setTab('likes')}>Likes</button>
      </div>
      {shown.length === 0 && (
        <p style={{ padding: 32, textAlign: 'center', color: '#536471' }}>{emptyText[tab]}</p>
      )}
      {shown.map((post) => (
        <Post
          key={tab + post.id}
          post={post}
          user={user}
          onOpenProfile={onOpenProfile}
          onOpenThread={onOpenThread}
        />
      ))}
    </div>
  );
}

export default Profile;