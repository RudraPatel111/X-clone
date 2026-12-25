# X Clone (Coding Club IITG Software Task, Task A)

Built by Rudra, web track: React (Vite) frontend + Node.js/Express backend + MongoDB (Mongoose).

## Requirements
- Node.js (LTS) and npm
- MongoDB running locally (or a MongoDB Atlas connection string)

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
node server.js
```
- `.env` holds `PORT` and `MONGODB_URI` (default: `mongodb://127.0.0.1:27017/xclone`). Edit it to use another database such as Atlas. Never commit `.env`.
- `npm run seed` fills the database with 10 accounts and 28 posts. It is safe to run more than once, because it skips anything that already exists.
- The server runs on http://localhost:4000

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173. Start the backend first.

### Demo accounts
`demo`, `campusnews`, `techclub`, `codingclub`, `aarav_dev` and `meera_codes`, all with password `demo123`. You can also sign up with a new account.

## What is implemented
- Light-theme 3-column layout (left nav, center feed, right sidebar), responsive
- Sign up / log in (username + password, no JWT, as the task allows) and onboarding wizard
- Home feed with For you and Following tabs, "Show N new posts", pre-seeded posts
- Post composer with 280-character counter, clickable #hashtags and @mentions
- Like, repost, bookmark, delete own post, reply and thread view, view counts
- Profiles with Posts / Replies / Likes tabs, edit profile, follow / unfollow
- Bookmarks, in-app notifications (likes, replies, follows, reposts, mentions)
- Explore: search users and posts, trending hashtags from real post data
- Right sidebar: search, Today's News (static sample headlines), trends, who to follow
- Modular Express backend (routes and controllers separated)
- Stage 3: MongoDB persistence with Mongoose models (User, Post, Notification, AIMessageMeta) and a seed script

## Not implemented (honest status)
- Stage 4 (@grok auto-routing and @gemini / @groq / @openrouter tagging). The AI accounts exist but do not respond yet.
- Stage 5 (Redis caching)
- A repost does not appear as a separate entry in followers' feeds
- Today's News headlines are static sample text, not a live feed

## Notes
- Passwords are stored in plain text because the task asks for simple auth. This is not safe for a real app.
- The logged-in user is sent in an `x-user-handle` header instead of a JWT.