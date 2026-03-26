const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: function() { return !this.googleId; }
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: function() {
      // Password is required only if not signing up via Google
      return !this.googleId;
    }
  },
  role: { 
    type: String, 
    enum: ['Client', 'Freelancer'], 
    default: 'Client'
  },
  googleId: { 
    type: String 
  },
  totalIncomeGenerated: {
    type: Number,
    default: 0
  },
  projectsCompletedCount: {
    type: Number,
    default: 0
  },
  numberOfBids: {
    type: Number,
    default: 0
  },
  projects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
