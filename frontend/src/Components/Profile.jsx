import { useState, useEffect } from 'react';
import Post from './Post';
import { request } from '../api';

function Profile({ handle, user, onOpenProfile }) {
  const [profile, setProfile] = useState(null);
  const [following, setFollowing] = useState(false);
  const [followers, setFollowers] = useState(0);

  useEffect(() => {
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

  if (!profile) return <p className="error">Loading...</p>;

  return (
    <div>
      <h2 className="feed-title">{profile.name}</h2>
      <div className="profile-head">
        <div className="avatar big">{profile.name[0].toUpperCase()}</div>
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
      {profile.posts.map((post) => (
        <Post key={post.id} post={post} user={user} onOpenProfile={onOpenProfile} />
      ))}
    </div>
  );
}

export default Profile;