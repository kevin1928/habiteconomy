const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, default: 'General' },
  frequency: { type: String, enum: ['daily', 'weekly'], default: 'daily' },
  xpReward: { type: Number, default: 10 },
  coinReward: { type: Number, default: 5 },
  streak: { type: Number, default: 0 },
  completedDates: [{ type: Date }],
}, { timestamps: true });

module.exports = mongoose.model('Habit', HabitSchema);
