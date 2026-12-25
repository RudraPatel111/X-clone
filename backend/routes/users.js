const express = require('express');
const router = express.Router();
const { getUser, followUser, suggestions, onboard, updateProfile } = require('../controllers/userController');

router.get('/suggestions', suggestions);
router.put('/onboarding', onboard);
router.put('/profile', updateProfile);
router.get('/:handle', getUser);
router.post('/:id/follow', followUser);

module.exports = router;