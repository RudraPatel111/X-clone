const User = require('../models/User');

function safeUser(user) {
  const obj = user.toJSON();
  delete obj.password;
  return obj;
}

async function currentUser(req) {
  const handle = req.headers['x-user-handle'];
  if (!handle) return null;
  return User.findOne({ handle });
}

module.exports = { safeUser, currentUser };