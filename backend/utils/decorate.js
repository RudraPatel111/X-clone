const User = require('../models/User');
const Post = require('../models/Post');

async function decoratePosts(docs) {
  if (docs.length === 0) return [];

  const handles = [...new Set(docs.map((p) => p.handle))];
  const authors = await User.find({ handle: { $in: handles } }, 'handle name');
  const names = {};
  authors.forEach((a) => {
    names[a.handle] = a.name;
  });

  const counts = await Post.aggregate([
    { $match: { parentPostId: { $in: docs.map((p) => p._id) } } },
    { $group: { _id: '$parentPostId', count: { $sum: 1 } } },
  ]);
  const replyCounts = {};
  counts.forEach((c) => {
    replyCounts[String(c._id)] = c.count;
  });

  return docs.map((p) => ({
    ...p.toJSON(),
    name: names[p.handle] || p.handle,
    replyCount: replyCounts[String(p._id)] || 0,
  }));
}

async function decoratePost(doc) {
  const result = await decoratePosts([doc]);
  return result[0];
}

module.exports = { decoratePosts, decoratePost };