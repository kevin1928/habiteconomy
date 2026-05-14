const mongoose = require('mongoose');

const RewardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  categoryColor: { type: String, default: 'bg-primary-container/90' }
}, { timestamps: true });

module.exports = mongoose.model('Reward', RewardSchema);
