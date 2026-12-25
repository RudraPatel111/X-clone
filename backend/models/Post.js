const mongoose = require('mongoose');
const cleanJson = require('./cleanJson');

const postSchema = new mongoose.Schema({
  handle: { type: String, required: true },
  text: { type: String, required: true, maxlength: 280 },
  parentPostId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: null },
  repostOf: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: null },
  likes: { type: [String], default: [] },
  bookmarks: { type: [String], default: [] },
  reposts: { type: [String], default: [] },
  hashtags: { type: [String], default: [] },
  mentions: { type: [String], default: [] },
  views: { type: Number, default: 0 },
  createdAt: { type: Number, default: Date.now },
});

postSchema.plugin(cleanJson);

module.exports = mongoose.model('Post', postSchema);