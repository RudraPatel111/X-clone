require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

const users = [
  { handle: 'campusnews', name: 'Campus News', bio: 'Updates from around campus.', password: 'demo123', daysAgo: 40 },
  { handle: 'techclub', name: 'Tech Club', bio: 'We build things and run workshops.', password: 'demo123', daysAgo: 38 },
  { handle: 'codingclub', name: 'Coding Club', bio: 'Learn, build and ship together.', password: 'demo123', daysAgo: 36 },
  { handle: 'aarav_dev', name: 'Aarav Mehta', bio: 'Backend tinkerer. Learning in public.', password: 'demo123', daysAgo: 20 },
  { handle: 'meera_codes', name: 'Meera Iyer', bio: 'Node, Mongo and too much chai.', password: 'demo123', daysAgo: 18 },
  { handle: 'demo', name: 'Demo User', bio: 'Trying out the app.', password: 'demo123', daysAgo: 5 },
  { handle: 'grok', name: 'Grok', bio: 'AI assistant. Smart model routing arrives in a later stage.', password: 'ai-account-no-login', daysAgo: 30 },
  { handle: 'gemini', name: 'Gemini', bio: 'AI assistant account for Google Gemini.', password: 'ai-account-no-login', daysAgo: 30 },
  { handle: 'groq', name: 'Groq', bio: 'AI assistant account for the Groq API.', password: 'ai-account-no-login', daysAgo: 30 },
  { handle: 'openrouter', name: 'OpenRouter', bio: 'AI assistant account for OpenRouter models.', password: 'ai-account-no-login', daysAgo: 30 },
];

const follows = [
  ['aarav_dev', 'techclub'],
  ['aarav_dev', 'codingclub'],
  ['aarav_dev', 'meera_codes'],
  ['meera_codes', 'techclub'],
  ['meera_codes', 'aarav_dev'],
  ['meera_codes', 'campusnews'],
  ['demo', 'campusnews'],
  ['demo', 'techclub'],
  ['demo', 'codingclub'],
  ['techclub', 'codingclub'],
  ['codingclub', 'techclub'],
  ['campusnews', 'techclub'],
];

const posts = [
  { key: 'p1', handle: 'campusnews', ago: 2900, views: 640, likes: ['techclub', 'aarav_dev', 'meera_codes', 'demo'], reposts: ['techclub'], text: 'Welcome to the campus feed! Share what is happening around you. #hello #campus' },
  { key: 'p2', handle: 'techclub', ago: 2600, views: 520, likes: ['campusnews', 'aarav_dev', 'meera_codes'], reposts: ['aarav_dev', 'codingclub'], text: 'Hackathon registrations are open. Teams of up to 4 can sign up this week. #hackathon #coding' },
  { key: 'p3', handle: 'techclub', ago: 2400, views: 310, likes: ['campusnews', 'demo'], reposts: [], text: 'Anyone learning React? Drop your questions below and we will help. @campusnews #react' },
  { key: 'p4', handle: 'codingclub', ago: 2200, views: 880, likes: ['techclub', 'aarav_dev', 'meera_codes', 'demo', 'campusnews'], reposts: ['techclub', 'meera_codes'], text: 'Coding Club recruitment tasks are live. Build something, push it to GitHub, and explain it. #coding #iitg' },
  { key: 'p5', handle: 'aarav_dev', ago: 1900, views: 240, likes: ['meera_codes', 'techclub'], reposts: [], text: 'Finally understood useEffect after building a tiny feed app. Small projects beat long tutorials. #react #coding' },
  { key: 'p6', handle: 'meera_codes', ago: 1750, views: 205, likes: ['aarav_dev', 'codingclub', 'demo'], reposts: [], text: 'Day 12 of learning Node and Express. My first REST API returns JSON and I am weirdly proud. #nodejs #coding' },
  { key: 'p7', handle: 'campusnews', ago: 1600, views: 450, likes: ['techclub', 'codingclub'], reposts: ['demo'], text: 'Library hours are extended during exam week. Plan your study sessions. #iitg #campus' },
  { key: 'p8', handle: 'demo', ago: 1450, views: 60, likes: ['campusnews'], reposts: [], text: 'Testing out this X clone. Posts, likes, bookmarks and replies all work. #hello' },
  { key: 'p9', handle: 'aarav_dev', ago: 1300, views: 190, likes: ['meera_codes', 'codingclub', 'techclub'], reposts: ['meera_codes'], text: 'Git tip: make small commits with clear messages. Future you will say thanks. #git #coding' },
  { key: 'p10', handle: 'techclub', ago: 1180, views: 410, likes: ['campusnews', 'codingclub', 'aarav_dev', 'demo'], reposts: ['codingclub'], text: 'Workshop on building REST APIs this Saturday. Bring your laptop. @codingclub #nodejs #workshop' },
  { key: 'p11', handle: 'meera_codes', ago: 1050, views: 170, likes: ['aarav_dev', 'techclub'], reposts: [], text: 'Mongoose schemas finally clicked: describe the shape once, validate everywhere. #mongodb #nodejs' },
  { key: 'p12', handle: 'codingclub', ago: 940, views: 720, likes: ['techclub', 'aarav_dev', 'meera_codes', 'demo'], reposts: ['techclub', 'aarav_dev'], text: 'Reminder: it is fine to submit an honest partial project. Clean code and understanding matter most. #coding #recruitment' },
  { key: 'p13', handle: 'campusnews', ago: 820, views: 390, likes: ['techclub', 'demo'], reposts: [], text: 'Placement season preparation has started. Seniors are sharing interview experiences. #placements #iitg' },
  { key: 'p14', handle: 'aarav_dev', ago: 700, views: 150, likes: ['meera_codes'], reposts: [], text: 'Anyone want to team up for the hackathon? I can handle the backend. @meera_codes #hackathon' },
  { key: 'p15', handle: 'demo', ago: 610, views: 48, likes: ['aarav_dev'], reposts: [], text: 'Dark mode or light mode for coding? I keep switching. #coding' },
  { key: 'p16', handle: 'techclub', ago: 520, views: 560, likes: ['codingclub', 'campusnews', 'aarav_dev', 'meera_codes'], reposts: ['codingclub'], text: 'AI tools can help you learn, but you must be able to explain every line you ship. #ai #coding' },
  { key: 'p17', handle: 'meera_codes', ago: 430, views: 130, likes: ['aarav_dev', 'demo'], reposts: [], text: 'Looking for a frontend partner for the hackathon. I know Express and MongoDB. @aarav_dev #hackathon' },
  { key: 'p18', handle: 'campusnews', ago: 340, views: 300, likes: ['demo', 'meera_codes', 'techclub'], reposts: [], text: 'Sunset from the hostel terrace today was unreal. #campus #hello' },
  { key: 'p19', handle: 'codingclub', ago: 260, views: 470, likes: ['techclub', 'aarav_dev', 'demo'], reposts: ['demo'], text: 'Resources for the software task are in the group. Start with JavaScript, then React and Express. #react #nodejs' },
  { key: 'p20', handle: 'aarav_dev', ago: 190, views: 110, likes: ['meera_codes', 'codingclub'], reposts: [], text: 'Learning about caching: Redis keeps hot data in memory so repeated reads are fast. #redis #backend' },
  { key: 'p21', handle: 'techclub', ago: 120, views: 260, likes: ['aarav_dev', 'meera_codes', 'codingclub'], reposts: [], text: 'Open source tip: read the README and the issue twice before writing a single line. #git #opensource' },
  { key: 'p22', handle: 'demo', ago: 60, views: 35, likes: ['campusnews', 'techclub'], reposts: [], text: 'Just followed a few clubs on here. Good way to keep up with campus news. #campus #iitg' },

  { key: 'r1', replyTo: 'p3', handle: 'aarav_dev', ago: 2350, views: 80, likes: ['techclub', 'meera_codes'], reposts: [], text: 'Yes! Start with components, props and state, then build a small app. #react' },
  { key: 'r2', replyTo: 'p3', handle: 'meera_codes', ago: 2300, views: 64, likes: ['aarav_dev'], reposts: [], text: 'Learning it right now. The official docs are a good place to start.' },
  { key: 'r3', replyTo: 'p2', handle: 'demo', ago: 2500, views: 40, likes: ['techclub'], reposts: [], text: 'Signing up with my team today!' },
  { key: 'r4', replyTo: 'p5', handle: 'meera_codes', ago: 1850, views: 55, likes: ['aarav_dev'], reposts: [], text: 'Same here. Building something small made hooks click for me. #react' },
  { key: 'r5', replyTo: 'p12', handle: 'aarav_dev', ago: 900, views: 70, likes: ['codingclub', 'meera_codes'], reposts: [], text: 'Good to know. Honest work it is.' },
  { key: 'r6', replyTo: 'p14', handle: 'meera_codes', ago: 650, views: 52, likes: ['aarav_dev'], reposts: [], text: 'I am in! Lets talk tomorrow. @aarav_dev #hackathon' },
];

function parseTags(text) {
  const hashtags = [...new Set((text.match(/#\w+/g) || []).map((t) => t.toLowerCase()))];
  const mentions = [...new Set((text.match(/@\w+/g) || []).map((m) => m.slice(1).toLowerCase()))];
  return { hashtags, mentions };
}

async function seedUsers() {
  let created = 0;
  for (const u of users) {
    const result = await User.updateOne(
      { handle: u.handle },
      {
        $setOnInsert: {
          username: u.handle,
          password: u.password,
          name: u.name,
          bio: u.bio,
          followers: [],
          following: [],
          onboarded: true,
          joinedAt: Date.now() - u.daysAgo * DAY,
        },
      },
      { upsert: true }
    );
    if (result.upsertedCount) created++;
  }
  return created;
}

async function seedFollows() {
  for (const [follower, target] of follows) {
    await User.updateOne({ handle: follower }, { $addToSet: { following: target } });
    await User.updateOne({ handle: target }, { $addToSet: { followers: follower } });
  }
}

async function seedPosts() {
  const ids = {};
  let created = 0;
  for (const p of posts) {
    let doc = await Post.findOne({ handle: p.handle, text: p.text });
    if (!doc) {
      const { hashtags, mentions } = parseTags(p.text);
      doc = await Post.create({
        handle: p.handle,
        text: p.text,
        hashtags,
        mentions,
        likes: p.likes,
        reposts: p.reposts,
        views: p.views,
        parentPostId: p.replyTo ? ids[p.replyTo] : null,
        createdAt: Date.now() - p.ago * MINUTE,
      });
      created++;
    }
    ids[p.key] = doc._id;
  }
  return created;
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  const newUsers = await seedUsers();
  await seedFollows();
  const newPosts = await seedPosts();

  console.log(`Users: ${newUsers} new (${users.length} total in seed)`);
  console.log(`Posts: ${newPosts} new (${posts.length} total in seed)`);
  console.log('Seed finished');
}

run()
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });