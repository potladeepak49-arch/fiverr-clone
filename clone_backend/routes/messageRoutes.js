const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// POST /api/messages -> Send a message
router.post('/', async (req, res) => {
  try {
    const { senderId, receiverId, content } = req.body;
    
    // In a real app, senderId would come from req.user (auth middleware)
    if (!senderId || !receiverId || !content) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      content
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/messages/:userId -> Get conversation context
router.get('/:userId', async (req, res) => {
  try {
    const { currentUserId } = req.query; 
    const { userId } = req.params;

    if (!currentUserId) {
        return res.status(400).json({ message: 'Missing currentUserId' });
    }

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: userId },
        { senderId: userId, receiverId: currentUserId }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
