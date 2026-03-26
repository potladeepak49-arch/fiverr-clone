const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Define routes for user stats
router.get('/:userId/stats', userController.getUserStats);

module.exports = router;
