# X Clone (Coding Club IITG Software Task, Task A)

Built by Rudra, web track: React (Vite) frontend + Node.js/Express backend.

## Setup

### Backend
```bash
cd backend
npm install
node server.js
```
Runs on http://localhost:4000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

Start the backend first, then the frontend. Demo accounts: `campusnews` / `demo123` and `techclub` / `demo123`, or sign up with a new one.

## What is implemented
- Light-theme 3-column layout (left nav, center feed, right sidebar), responsive
- Sign up / log in (username + password, no JWT, as the task allows)
- Home feed with For you and Following tabs, pre-seeded posts
- Post composer with 280-character counter
- Like and unlike, saved on the server
- Modular Express backend (routes and controllers separated), in-memory data store

## Not implemented (honest status)
- Onboarding wizard, replies/thread view, profile page, follow, bookmarks screen, explore/search, notifications
- Stage 3 (MongoDB, seed script), Stage 4 (LLM tagging), Stage 5 (Redis)
- Data is stored in memory, so restarting the backend resets accounts and posts

## Notes
- Passwords are stored in plain text because the task asks for simple auth. This is not safe for a real app.
- The logged-in user is sent in an `x-user-handle` header instead of a JWT.