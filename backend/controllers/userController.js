const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const wrapAll = require('../utils/asyncHandler');
const { safeUser, currentUser } = require('../utils/userHelpers');
const { decoratePosts } = require('../utils/decorate');
const { addNotification } = require('../utils/notify');

async function getUser(req, res) {
  const user = await User.findOne({ handle: req.params.handle });
  if (!user) return res.status(404).json({ error: 'User not found' });

  const mine = await Post.find({ handle: user.handle }).sort({ createdAt: -1 });
  const liked = await Post.find({ likes: user.handle }).sort({ createdAt: -1 });

  res.json({
    ...safeUser(user),
    posts: await decoratePosts(mine.filter((p) => !p.parentPostId)),
    replies: await decoratePosts(mine.filter((p) => p.parentPostId)),
    likedPosts: await decoratePosts(liked),
  });
}

async function followUser(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: 'User not found' });
  }
  const target = await User.findById(req.params.id);
  if (!target) return res.status(404).json({ error: 'User not found' });
  if (String(me._id) === String(target._id)) {
    return res.status(400).json({ error: "You can't follow yourself" });
  }

  if (me.following.includes(target.handle)) {
    me.following = me.following.filter((h) => h !== target.handle);
    target.followers = target.followers.filter((h) => h !== me.handle);
    await me.save();
    await target.save();
  } else {
    me.following = [...me.following, target.handle];
    target.followers = [...target.followers, me.handle];
    await me.save();
    await target.save();
    await addNotification('follow', me.handle, target.handle);
  }

  res.json({
    following: me.following.includes(target.handle),
    followerCount: target.followers.length,
  });
}

async function suggestions(req, res) {
  const me = await currentUser(req);
  const filter = { onboarded: true };
  if (me) filter.handle = { $ne: me.handle };
  const list = await User.find(filter);
  res.json(list.map(safeUser));
}

async function onboard(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });

  const { name, handle, bio, follow } = req.body;
  if (!name || !name.trim() || !handle) {
    return res.status(400).json({ error: 'Name and handle are required' });
  }
  const clean = handle.trim().toLowerCase().replace(/^@/, '');
  if (!/^\w{3,15}$/.test(clean)) {
    return res.status(400).json({ error: 'Handle must be 3-15 letters, numbers or underscores' });
  }
  const taken = await User.findOne({ handle: clean, _id: { $ne: me._id } });
  if (taken) return res.status(409).json({ error: 'That handle is already taken' });

  me.handle = clean;
  me.name = name.trim();
  me.bio = (bio || '').trim().slice(0, 160);
  me.onboarded = true;

  for (const h of follow || []) {
    const target = await User.findOne({ handle: h });
    if (target && String(target._id) !== String(me._id) && !me.following.includes(h)) {
      me.following = [...me.following, h];
      target.followers = [...target.followers, me.handle];
      await target.save();
    }
  }

  await me.save();
  res.json(safeUser(me));
}

async function updateProfile(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });

  const { name, bio } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });

  me.name = name.trim().slice(0, 50);
  me.bio = (bio || '').trim().slice(0, 160);
  await me.save();
  res.json(safeUser(me));
}

module.exports = wrapAll({ getUser, followUser, suggestions, onboard, updateProfile });