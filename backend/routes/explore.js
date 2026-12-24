const express = require('express');
const router = express.Router();
const { search, trends, getNotifications } = require('../controllers/exploreController');

router.get('/search', search);
router.get('/trends', trends);
router.get('/notifications', getNotifications);

module.exports = router;