const users = [
  { id: 1, username: 'campusnews', password: 'demo123', handle: 'campusnews', name: 'Campus News', bio: '', followers: [], following: [], onboarded: true, joinedAt: Date.now() },
  { id: 2, username: 'techclub', password: 'demo123', handle: 'techclub', name: 'Tech Club', bio: '', followers: [], following: [], onboarded: true, joinedAt: Date.now() },
];

const posts = [
  { id: 1, handle: 'campusnews', text: 'Welcome to the campus feed! #hello', likes: [], bookmarks: [], reposts: [], views: 0, parentId: null, createdAt: Date.now() - 3000 },
  { id: 2, handle: 'techclub', text: 'Hackathon registrations are open. #coding', likes: [], bookmarks: [], reposts: [], views: 0, parentId: null, createdAt: Date.now() - 2000 },
  { id: 3, handle: 'techclub', text: 'Anyone learning React? @campusnews', likes: [], bookmarks: [], reposts: [], views: 0, parentId: null, createdAt: Date.now() - 1000 },
];

const counters = { user: 3, post: 4, notification: 1 };
const notifications = [];

module.exports = { users, posts, counters, notifications };