const mongoose = require('mongoose');
const cleanJson = require('./cleanJson');

const notificationSchema = new mongoose.Schema({
  type: { type: String, enum: ['like', 'reply', 'follow', 'repost', 'mention', 'grok'], required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: null },
  createdAt: { type: Number, default: Date.now },
});

notificationSchema.plugin(cleanJson);

module.exports = mongoose.model('Notification', notificationSchema);