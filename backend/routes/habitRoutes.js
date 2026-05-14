const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');
const User = require('../models/User');

const auth = require('../middleware/auth');
const Completion = require('../models/Completion');

router.get('/', auth, async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user.userId });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const habit = new Habit({ ...req.body, userId: req.user.userId });
    await habit.save();
    res.status(201).json(habit);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true }
    );
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json({ message: 'Habit deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/complete', auth, async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    
    const today = new Date().setHours(0,0,0,0);
    const lastCompleted = habit.completedDates.length > 0 ? new Date(habit.completedDates[habit.completedDates.length - 1]).setHours(0,0,0,0) : null;
    
    if (lastCompleted === today) {
      return res.status(400).json({ error: 'Already completed today' });
    }

    // Streak Logic
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0,0,0,0);

    if (lastCompleted === yesterday.getTime()) {
      habit.streak += 1;
    } else {
      habit.streak = 1;
    }

    habit.completedDates.push(new Date());
    await habit.save();
    
    // Update user stats and streaks
    const user = await User.findById(req.user.userId);
    if (user) {
      user.xp += habit.xpReward;
      user.coins += habit.coinReward;
      user.level = Math.floor(user.xp / 100) + 1;

      // Overall User Streak Logic
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate.getFullYear(), user.lastActiveDate.getMonth(), user.lastActiveDate.getDate()).getTime() : null;
      const yesterday = today - (24 * 60 * 60 * 1000);

      if (lastActive !== today) {
        if (lastActive === yesterday) {
          user.currentOverallStreak += 1;
        } else {
          user.currentOverallStreak = 1;
        }
        user.lastActiveDate = now;
        if (user.currentOverallStreak > user.bestStreak) {
          user.bestStreak = user.currentOverallStreak;
        }
      }
      
      await user.save();
    }
    
    // Log completion
    const completionLog = new Completion({
      userId: req.user.userId,
      habitId: habit._id,
      xpEarned: habit.xpReward,
      coinsEarned: habit.coinReward
    });
    await completionLog.save();
    
    res.json({ habit, user: { xp: user.xp, coins: user.coins, level: user.level, currentOverallStreak: user.currentOverallStreak, bestStreak: user.bestStreak }, log: completionLog });
  } catch (error) {
    
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
