const { users, posts, notifications } = require('../data/store');

function search(req, res) {
  const q = (req.query.q || '').toLowerCase().trim();
  if (!q) return res.json({ users: [], posts: [] });
  const foundUsers = users
    .filter((u) => u.handle.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))
    .map(({ password, ...rest }) => rest);
  const foundPosts = posts
    .filter((p) => p.text.toLowerCase().includes(q))
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((p) => {
      const author = users.find((u) => u.handle === p.handle);
      return { ...p, name: author ? author.name : p.handle };
    });
  res.json({ users: foundUsers, posts: foundPosts });
}

function trends(req, res) {
  const counts = {};
  posts.forEach((p) => {
    const tags = p.text.match(/#\w+/g) || [];
    tags.forEach((t) => {
      const key = t.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    });
  });
  const list = Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  res.json(list);
}

function getNotifications(req, res) {
  const handle = req.headers['x-user-handle'];
  const list = notifications
    .filter((n) => n.to === handle)
    .sort((a, b) => b.createdAt - a.createdAt);
  res.json(list);
}

module.exports = { search, trends, getNotifications };