import { useState, useEffect } from 'react';
import Post from './Post';
import Avatar from './Avatar';
import { request } from '../api';

function Profile({ handle, user, onOpenProfile, onOpenThread }) {
  const [profile, setProfile] = useState(null);
  const [following, setFollowing] = useState(false);
  const [followers, setFollowers] = useState(0);

  useEffect(() => {
    setProfile(null);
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

  if (!profile) {
    return <p style={{ padding: 24, textAlign: 'center', color: '#536471' }}>Loading...</p>;
  }

  return (
    <div>
      <h2 className="feed-title">{profile.name}</h2>
      <div className="profile-head">
        <Avatar name={profile.name} handle={profile.handle} big />
        <div className="profile-info">
          <div className="user-name">{profile.name}</div>
          <div className="user-handle">@{profile.handle}</div>
          <p>{profile.bio || 'No bio yet.'}</p>
          <div className="user-handle">
            Joined {new Date(profile.joinedAt).toLocaleDateString()} · {profile.following.length} Following · {followers} Followers
          </div>
        </div>
        {profile.handle !== user.handle && (
          <button className="post-btn small" onClick={toggleFollow}>
            {following ? 'Unfollow' : 'Follow'}
          </button>
        )}
      </div>
      {profile.posts.length === 0 && (
        <p style={{ padding: 32, textAlign: 'center', color: '#536471' }}>No posts yet.</p>
      )}
      {profile.posts.map((post) => (
        <Post key={post.id} post={post} user={user} onOpenProfile={onOpenProfile} onOpenThread={onOpenThread} />
      ))}
    </div>
  );
}

export default Profile;