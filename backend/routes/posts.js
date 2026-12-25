const express = require('express');
const router = express.Router();
const {
  getFeed,
  createPost,
  getPost,
  deletePost,
  likePost,
  repostPost,
  bookmarkPost,
  getBookmarks,
  replyToPost,
} = require('../controllers/postController');

router.get('/feed', getFeed);
router.get('/bookmarks', getBookmarks);
router.post('/', createPost);
router.get('/:id', getPost);
router.delete('/:id', deletePost);
router.post('/:id/like', likePost);
router.post('/:id/repost', repostPost);
router.post('/:id/bookmark', bookmarkPost);
router.post('/:id/reply', replyToPost);

module.exports = router;