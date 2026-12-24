const { users, posts } = require('../data/store');
const { addNotification } = require('../utils/notify');

function getUser(req, res) {
  const user = users.find((u) => u.handle === req.params.handle);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password, ...safeUser } = user;
  const userPosts = posts
    .filter((p) => p.handle === user.handle && p.parentId === null)
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((p) => ({ ...p, name: user.name }));
  res.json({ ...safeUser, posts: userPosts });
}

function followUser(req, res) {
  const me = users.find((u) => u.handle === req.headers['x-user-handle']);
  const target = users.find((u) => u.id === Number(req.params.id));
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  if (!target) return res.status(404).json({ error: 'User not found' });
  if (me.id === target.id) return res.status(400).json({ error: "You can't follow yourself" });

  if (me.following.includes(target.handle)) {
    me.following = me.following.filter((h) => h !== target.handle);
    target.followers = target.followers.filter((h) => h !== me.handle);
  } else {
    me.following.push(target.handle);
    target.followers.push(me.handle);
    addNotification('follow', me.handle, target.handle);
  }
  res.json({
    following: me.following.includes(target.handle),
    followerCount: target.followers.length,
  });
}

function suggestions(req, res) {
  const handle = req.headers['x-user-handle'];
  const list = users
    .filter((u) => u.onboarded && u.handle !== handle)
    .map(({ password, ...rest }) => rest);
  res.json(list);
}

function onboard(req, res) {
  const me = users.find((u) => u.handle === req.headers['x-user-handle']);
  if (!me) return res.status(401).json({ error: 'Not logged in' });

  const { name, handle, bio, follow } = req.body;
  if (!name || !name.trim() || !handle) {
    return res.status(400).json({ error: 'Name and handle are required' });
  }
  const clean = handle.trim().toLowerCase().replace(/^@/, '');
  if (!/^\w{3,15}$/.test(clean)) {
    return res.status(400).json({ error: 'Handle must be 3-15 letters, numbers or underscores' });
  }
  if (users.find((u) => u.handle === clean && u.id !== me.id)) {
    return res.status(409).json({ error: 'That handle is already taken' });
  }

  me.handle = clean;
  me.name = name.trim();
  me.bio = (bio || '').trim().slice(0, 160);
  me.onboarded = true;

  (follow || []).forEach((h) => {
    const target = users.find((u) => u.handle === h);
    if (target && target.id !== me.id && !me.following.includes(h)) {
      me.following.push(h);
      target.followers.push(me.handle);
    }
  });

  const { password, ...safeUser } = me;
  res.json(safeUser);
}

module.exports = { getUser, followUser, suggestions, onboard };