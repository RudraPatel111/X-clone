const { users, counters } = require('../data/store');

function safe(user) {
  const { password, ...rest } = user;
  return rest;
}

function signup(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  if (users.find((u) => u.username === username)) {
    return res.status(409).json({ error: 'Username already taken' });
  }
  const user = {
    id: counters.user++, username, password, handle: username, name: username,
    bio: '', followers: [], following: [], onboarded: false, joinedAt: Date.now(),
  };
  users.push(user);
  res.status(201).json(safe(user));
}

function login(req, res) {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid username or password' });
  res.json(safe(user));
}

function me(req, res) {
  const user = users.find((u) => u.handle === req.headers['x-user-handle']);
  if (!user) return res.status(401).json({ error: 'Not logged in' });
  res.json(safe(user));
}

module.exports = { signup, login, me };