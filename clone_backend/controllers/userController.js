const User = require('../models/User');

// Get user stats
exports.getUserStats = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId)
      .select('fullName email totalIncomeGenerated projectsCompletedCount numberOfBids projects')
      .populate('projects', 'title description status price');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve user stats', details: err.message });
  }
};
