const mongoose = require('mongoose');
const cleanJson = require('./cleanJson');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  handle: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  bio: { type: String, default: '' },
  followers: { type: [String], default: [] },
  following: { type: [String], default: [] },
  onboarded: { type: Boolean, default: false },
  joinedAt: { type: Number, default: Date.now },
});

userSchema.plugin(cleanJson);

module.exports = mongoose.model('User', userSchema);