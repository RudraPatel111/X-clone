## What is implemented
- Light-theme 3-column layout (left nav, center feed, right sidebar), responsive
- Sign up / log in (username + password, no JWT, as the task allows)
- Onboarding wizard (display name, unique @handle, bio, accounts to follow)
- Home feed with For you and Following tabs, pre-seeded posts
- Post composer with 280-character counter
- Like, bookmark, reply and thread view, all saved on the server
- Profiles (bio, join date, follower/following counts, posts) with follow / unfollow
- Bookmarks screen, in-app notifications (likes, replies, follows)
- Explore: search for users and posts, trending hashtags from real post data
- Modular Express backend (routes and controllers separated), in-memory data store
- Right sidebar with search, Today's News (static sample headlines), trending hashtags from real posts, and Who to follow

## Not implemented (honest status)
- Repost, delete own post, edit profile, view counts, "Show N new posts"
- Replies and Likes tabs on profiles, Grok page
- Stage 3 (MongoDB, seed script), Stage 4 (LLM tagging), Stage 5 (Redis)
- Data is stored in memory, so restarting the backend resets accounts and posts