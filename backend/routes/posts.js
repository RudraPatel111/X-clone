const express = require('express');
const router = express.Router();
const { getFeed, createPost, likePost, bookmarkPost, getBookmarks, getPost, replyToPost } = require('../controllers/postController');

router.get('/feed', getFeed);
router.get('/bookmarks', getBookmarks);
router.post('/', createPost);
router.get('/:id', getPost);
router.post('/:id/like', likePost);
router.post('/:id/bookmark', bookmarkPost);
router.post('/:id/reply', replyToPost);

module.exports = router;