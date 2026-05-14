const express = require('express');
const router = express.Router();
const Reward = require('../models/Reward');
const auth = require('../middleware/auth');

// Get all rewards
router.get('/', async (req, res) => {
  try {
    const rewards = await Reward.find();
    res.json(rewards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin only: Create a reward (optional, for seeding)
router.post('/', auth, async (req, res) => {
  try {
    const reward = new Reward(req.body);
    await reward.save();
    res.status(201).json(reward);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
