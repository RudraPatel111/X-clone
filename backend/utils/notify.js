const { users, notifications, counters } = require('../data/store');

function addNotification(type, from, to, postId = null) {
  if (from === to) return;
  notifications.push({ id: counters.notification++, type, from, to, postId, createdAt: Date.now() });
}

function notifyMentions(text, from, postId) {
  const found = text.match(/@(\w+)/g) || [];
  const handles = [...new Set(found.map((m) => m.slice(1).toLowerCase()))];
  handles.forEach((h) => {
    if (users.find((u) => u.handle === h)) addNotification('mention', from, h, postId);
  });
}

module.exports = { addNotification, notifyMentions };