const mongoose = require('mongoose');
const cleanJson = require('./cleanJson');

const aiMessageMetaSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  model: { type: String, required: true },
  tokens: { type: Number, default: 0 },
  latencyMs: { type: Number, default: 0 },
  createdAt: { type: Number, default: Date.now },
});

aiMessageMetaSchema.plugin(cleanJson);

module.exports = mongoose.model('AIMessageMeta', aiMessageMetaSchema);