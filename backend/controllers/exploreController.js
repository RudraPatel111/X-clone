const User = require('../models/User');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const wrapAll = require('../utils/asyncHandler');
const { safeUser, currentUser } = require('../utils/userHelpers');
const { decoratePosts } = require('../utils/decorate');

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function search(req, res) {
  const q = (req.query.q || '').trim();
  if (!q) return res.json({ users: [], posts: [] });

  const pattern = new RegExp(escapeRegex(q), 'i');
  const users = await User.find({ $or: [{ handle: pattern }, { name: pattern }] }).limit(20);
  const posts = await Post.find({ text: pattern }).sort({ createdAt: -1 }).limit(50);

  res.json({
    users: users.map(safeUser),
    posts: await decoratePosts(posts),
  });
}

async function trends(req, res) {
  const rows = await Post.aggregate([
    { $unwind: '$hashtags' },
    { $group: { _id: '$hashtags', count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } },
    { $limit: 5 },
  ]);
  res.json(rows.map((r) => ({ tag: r._id, count: r.count })));
}

async function getNotifications(req, res) {
  const me = await currentUser(req);
  if (!me) return res.json([]);
  const list = await Notification.find({ to: me.handle }).sort({ createdAt: -1 }).limit(100);
  res.json(list);
}

module.exports = wrapAll({ search, trends, getNotifications });