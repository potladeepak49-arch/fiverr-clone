const express = require('express');
const router = express.Router();
const bidController = require('../controllers/bidController');

// Define routes
router.post('/', bidController.createBid);
router.get('/user/:userId', bidController.getUserBids);

module.exports = router;
