const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const validateApiKey = require('../middleware/auth');

// This matches the requirement for a POST endpoint
// The full path will be http://your-ip:5000/api/analyze
router.post('/analyze', validateApiKey, chatController.analyzeMessage);

module.exports = router;