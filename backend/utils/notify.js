const User = require('../models/User');
const Notification = require('../models/Notification');

async function addNotification(type, from, to, postId = null) {
  if (from === to) return;
  await Notification.create({ type, from, to, postId });
}

async function notifyMentions(text, from, postId) {
  const found = text.match(/@(\w+)/g) || [];
  const handles = [...new Set(found.map((m) => m.slice(1).toLowerCase()))];
  for (const handle of handles) {
    const exists = await User.exists({ handle });
    if (exists) await addNotification('mention', from, handle, postId);
  }
}

module.exports = { addNotification, notifyMentions };