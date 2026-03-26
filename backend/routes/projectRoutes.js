const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// Define routes
router.post('/', projectController.createProject);
router.patch('/:projectId/assign', projectController.assignFreelancer);
router.patch('/:projectId/complete', projectController.completeProject);

module.exports = router;
