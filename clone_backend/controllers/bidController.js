const Bid = require('../models/Bid');
const User = require('../models/User');

// Create a new bid
exports.createBid = async (req, res) => {
  try {
    const { projectId, freelancerId, amount, proposal } = req.body;

    // In a real app, freelancerId comes from req.user.id
    const newBid = new Bid({
      projectId,
      freelancerId,
      amount,
      proposal,
      status: 'pending'
    });

    const savedBid = await newBid.save();

    // Increment freelancer's bid count
    await User.findByIdAndUpdate(freelancerId, { $inc: { numberOfBids: 1 } });

    res.status(201).json(savedBid);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create bid', details: err.message });
  }
};

// Get bids for a specific user
exports.getUserBids = async (req, res) => {
  try {
    const { userId } = req.params;
    const bids = await Bid.find({ freelancerId: userId }).populate('projectId');
    
    res.status(200).json(bids);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve user bids', details: err.message });
  }
};
