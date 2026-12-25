const mongoose = require('mongoose');
const Post = require('../models/Post');
const wrapAll = require('../utils/asyncHandler');
const { currentUser } = require('../utils/userHelpers');
const { decoratePosts, decoratePost } = require('../utils/decorate');
const { addNotification, notifyMentions } = require('../utils/notify');

function parseTags(text) {
  const hashtags = [...new Set((text.match(/#\w+/g) || []).map((t) => t.toLowerCase()))];
  const mentions = [...new Set((text.match(/@\w+/g) || []).map((m) => m.slice(1).toLowerCase()))];
  return { hashtags, mentions };
}

async function findPost(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Post.findById(id);
}

async function removeTree(id) {
  const children = await Post.find({ parentPostId: id }, '_id');
  for (const child of children) {
    await removeTree(child._id);
  }
  await Post.deleteOne({ _id: id });
}

async function getFeed(req, res) {
  const tab = req.query.tab === 'following' ? 'following' : 'foryou';
  const me = await currentUser(req);
  const filter = { parentPostId: null };
  if (tab === 'following') {
    filter.handle = { $in: me ? me.following : [] };
  }
  const list = await Post.find(filter).sort({ createdAt: -1 });
  res.json(await decoratePosts(list));
}

async function createPost(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });

  const text = req.body.text;
  if (typeof text !== 'string' || text.trim() === '' || text.length > 280) {
    return res.status(400).json({ error: 'Post must be 1-280 characters' });
  }

  const clean = text.trim();
  const { hashtags, mentions } = parseTags(clean);
  const post = await Post.create({ handle: me.handle, text: clean, hashtags, mentions });
  await notifyMentions(clean, me.handle, post._id);
  res.status(201).json(await decoratePost(post));
}

async function getPost(req, res) {
  const post = await findPost(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  if (!req.query.noview) {
    post.views += 1;
    await post.save();
  }

  const replies = await Post.find({ parentPostId: post._id }).sort({ createdAt: 1 });
  const decorated = await decoratePost(post);
  res.json({ ...decorated, replies: await decoratePosts(replies) });
}

async function deletePost(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  const post = await findPost(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.handle !== me.handle) {
    return res.status(403).json({ error: 'You can only delete your own posts' });
  }
  await removeTree(post._id);
  res.json({ deleted: true });
}

async function toggle(req, res, field, notifyType) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  const post = await findPost(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const list = post[field];
  if (list.includes(me.handle)) {
    post[field] = list.filter((h) => h !== me.handle);
    await post.save();
  } else {
    post[field] = [...list, me.handle];
    await post.save();
    if (notifyType) await addNotification(notifyType, me.handle, post.handle, post._id);
  }
  res.json(await decoratePost(post));
}

function likePost(req, res) {
  return toggle(req, res, 'likes', 'like');
}

function repostPost(req, res) {
  return toggle(req, res, 'reposts', 'repost');
}

function bookmarkPost(req, res) {
  return toggle(req, res, 'bookmarks', null);
}

async function getBookmarks(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  const list = await Post.find({ bookmarks: me.handle }).sort({ createdAt: -1 });
  res.json(await decoratePosts(list));
}

async function replyToPost(req, res) {
  const me = await currentUser(req);
  if (!me) return res.status(401).json({ error: 'Not logged in' });
  const parent = await findPost(req.params.id);
  if (!parent) return res.status(404).json({ error: 'Post not found' });

  const text = req.body.text;
  if (typeof text !== 'string' || text.trim() === '' || text.length > 280) {
    return res.status(400).json({ error: 'Reply must be 1-280 characters' });
  }

  const clean = text.trim();
  const { hashtags, mentions } = parseTags(clean);
  const reply = await Post.create({
    handle: me.handle,
    text: clean,
    hashtags,
    mentions,
    parentPostId: parent._id,
  });
  await addNotification('reply', me.handle, parent.handle, parent._id);
  await notifyMentions(clean, me.handle, reply._id);
  res.status(201).json(await decoratePost(reply));
}

module.exports = wrapAll({
  getFeed,
  createPost,
  getPost,
  deletePost,
  likePost,
  repostPost,
  bookmarkPost,
  getBookmarks,
  replyToPost,
});