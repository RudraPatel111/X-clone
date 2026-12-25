const User = require('../models/User');
const wrapAll = require('../utils/asyncHandler');
const { safeUser, currentUser } = require('../utils/userHelpers');

async function signup(req, res) {
  const username = (req.body.username || '').trim().toLowerCase();
  const password = req.body.password;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  const taken = await User.findOne({ $or: [{ username }, { handle: username }] });
  if (taken) return res.status(409).json({ error: 'Username already taken' });

  const user = await User.create({ username, password, handle: username, name: username });
  res.status(201).json(safeUser(user));
}

async function login(req, res) {
  const username = (req.body.username || '').trim().toLowerCase();
  const password = req.body.password;
  if (!username || !password) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  const user = await User.findOne({ username, password });
  if (!user) return res.status(401).json({ error: 'Invalid username or password' });
  res.json(safeUser(user));
}

async function me(req, res) {
  const user = await currentUser(req);
  if (!user) return res.status(401).json({ error: 'Not logged in' });
  res.json(safeUser(user));
}

module.exports = wrapAll({ signup, login, me });