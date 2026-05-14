const mongoose = require('mongoose');

const CompletionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true },
  date: { type: Date, default: Date.now },
  xpEarned: { type: Number, default: 0 },
  coinsEarned: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Completion', CompletionSchema);
