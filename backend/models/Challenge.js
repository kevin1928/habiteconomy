const mongoose = require('mongoose');

const ChallengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  duration: { type: Number, required: true }, // in days
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  invitedParticipants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // New field
  completedParticipants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Track who finished
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  status: { type: String, enum: ['pending', 'active', 'completed'], default: 'pending' },
  type: { type: String, default: 'daily workout' }, // e.g. '7-day daily workout challenge'
}, { timestamps: true });

module.exports = mongoose.model('Challenge', ChallengeSchema);
