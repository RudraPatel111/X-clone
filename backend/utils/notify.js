const { notifications, counters } = require('../data/store');

function addNotification(type, from, to, postId = null) {
  if (from === to) return;
  notifications.push({ id: counters.notification++, type, from, to, postId, createdAt: Date.now() });
}

module.exports = { addNotification };