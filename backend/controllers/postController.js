const { users, posts, counters } = require('../data/store');
const { addNotification, notifyMentions } = require('../utils/notify');

function withAuthor(post) {
  const author = users.find((u) => u.handle === post.handle);
  return {
    ...post,
    name: author ? author.name : post.handle,
    likeCount: post.likes.length,
    replyCount: posts.filter((p) => p.parentId === post.id).length,
  };
}

function getFeed(req, res) {
  const tab = req.query.tab || 'foryou';
  const me = users.find((u) => u.handle === req.headers['x-user-handle']);
  let list = posts.filter((p) => p.parentId === null);
  if (tab === 'following') {
    const following = me ? me.following : [];
    list = list.filter((p) => following.includes(p.handle));
  }
  list = [...list].sort((a, b) => b.createdAt - a.createdAt);
  res.json(list.map(withAuthor));
}

function createPost(req, res) {
  const handle = req.headers['x-user-handle'];
  const { text } = req.body;
  if (!users.find((u) => u.handle === handle)) return res.status(401).json({ error: 'Not logged in' });
  if (!text || text.trim() === '' || text.length > 280) {
    return res.status(400).json({ error: 'Post must be 1-280 characters' });
  }
  const post = { id: counters.post++, handle, text: text.trim(), likes: [], bookmarks: [], parentId: null, createdAt: Date.now() };
  posts.push(post);
  notifyMentions(post.text, handle, post.id);
  res.status(201).json(withAuthor(post));
}

function likePost(req, res) {
  const handle = req.headers['x-user-handle'];
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.likes.includes(handle)) {
    post.likes = post.likes.filter((h) => h !== handle);
  } else {
    post.likes.push(handle);
    addNotification('like', handle, post.handle, post.id);
  }
  res.json(withAuthor(post));
}

function bookmarkPost(req, res) {
  const handle = req.headers['x-user-handle'];
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.bookmarks.includes(handle)) {
    post.bookmarks = post.bookmarks.filter((h) => h !== handle);
  } else {
    post.bookmarks.push(handle);
  }
  res.json(withAuthor(post));
}

function getBookmarks(req, res) {
  const handle = req.headers['x-user-handle'];
  const list = posts
    .filter((p) => p.bookmarks.includes(handle))
    .sort((a, b) => b.createdAt - a.createdAt);
  res.json(list.map(withAuthor));
}

function getPost(req, res) {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const replies = posts
    .filter((p) => p.parentId === post.id)
    .sort((a, b) => a.createdAt - b.createdAt)
    .map(withAuthor);
  res.json({ ...withAuthor(post), replies });
}

function replyToPost(req, res) {
  const handle = req.headers['x-user-handle'];
  const parent = posts.find((p) => p.id === Number(req.params.id));
  const { text } = req.body;
  if (!users.find((u) => u.handle === handle)) return res.status(401).json({ error: 'Not logged in' });
  if (!parent) return res.status(404).json({ error: 'Post not found' });
  if (!text || text.trim() === '' || text.length > 280) {
    return res.status(400).json({ error: 'Reply must be 1-280 characters' });
  }
  const reply = { id: counters.post++, handle, text: text.trim(), likes: [], bookmarks: [], parentId: parent.id, createdAt: Date.now() };
  posts.push(reply);
  notifyMentions(reply.text, handle, reply.id);
  addNotification('reply', handle, parent.handle, parent.id);
  res.status(201).json(withAuthor(reply));
}

module.exports = { getFeed, createPost, likePost, bookmarkPost, getBookmarks, getPost, replyToPost };