const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const LoginLog = require('../models/LoginLog');
const Habit = require('../models/Habit');

const auth = require('../middleware/auth');

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please provide name, email and password' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    const user = new User({ 
      name, 
      email, 
      password,
      currentOverallStreak: 1,
      bestStreak: 1,
      lastActiveDate: new Date()
    });
    await user.save();

    // Create initial login log for registration day
    await new LoginLog({ userId: user._id }).save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    
    // Log the login
    const today = new Date().setHours(0,0,0,0);
    const existingLog = await LoginLog.findOne({ userId: user._id, date: { $gte: today } });
    if (!existingLog) {
      await new LoginLog({ userId: user._id }).save();
    }

    res.json({ token, user: { _id: user._id, name: user.name, xp: user.xp, coins: user.coins, level: user.level, email: user.email, currentOverallStreak: user.currentOverallStreak, bestStreak: user.bestStreak } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/me', auth, async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    if (name) user.name = name;
    if (email) user.email = email;
    if (avatar) user.avatar = avatar;
    
    await user.save();
    res.json({ _id: user._id, name: user.name, xp: user.xp, coins: user.coins, level: user.level, email: user.email, avatar: user.avatar });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/redeem', auth, async (req, res) => {
  try {
    const { price } = req.body;
    const user = await User.findById(req.user.userId);
    if (user.coins < price) {
      return res.status(400).json({ error: 'Insufficient coins' });
    }
    user.coins -= price;
    await user.save();
    res.json({ coins: user.coins, message: 'Reward redeemed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/leaderboard', auth, async (req, res) => {
  try {
    const users = await User.find().sort({ xp: -1 }).limit(10).select('name xp level avatar');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/friends', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('friends', 'name xp level avatar');
    res.json(user.friends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/friend-requests', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('friendRequests', 'name avatar xp level');
    res.json(user.friendRequests || []);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/send-friend-request', auth, async (req, res) => {
  try {
    const { friendId } = req.body;
    if (!friendId) return res.status(400).json({ message: 'Friend ID required' });
    if (friendId === req.user.userId) return res.status(400).json({ message: 'Cannot friend yourself' });

    const targetUser = await User.findById(friendId);
    if (!targetUser) return res.status(404).json({ message: 'User not found' });

    if (targetUser.friends.includes(req.user.userId)) {
      return res.status(400).json({ message: 'Already friends' });
    }

    if (targetUser.friendRequests.includes(req.user.userId)) {
      return res.status(400).json({ message: 'Request already sent' });
    }

    targetUser.friendRequests.push(req.user.userId);
    await targetUser.save();
    res.json({ message: 'Friend request sent' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/accept-friend-request', auth, async (req, res) => {
  try {
    const { friendId } = req.body;
    const user = await User.findById(req.user.userId);
    const friend = await User.findById(friendId);

    if (!friend) return res.status(404).json({ message: 'User not found' });

    // Remove from requests
    user.friendRequests = user.friendRequests.filter(id => id.toString() !== friendId);
    
    // Add to friends for both
    if (!user.friends.includes(friendId)) user.friends.push(friendId);
    if (!friend.friends.includes(req.user.userId)) friend.friends.push(req.user.userId);

    await user.save();
    await friend.save();
    res.json({ message: 'Friend request accepted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/decline-friend-request', auth, async (req, res) => {
  try {
    const { friendId } = req.body;
    const user = await User.findById(req.user.userId);
    
    user.friendRequests = user.friendRequests.filter(id => id.toString() !== friendId);
    await user.save();
    res.json({ message: 'Friend request declined' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/redeem', auth, async (req, res) => {
  try {
    const { price } = req.body;
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    if (user.coins < price) {
      return res.status(400).json({ error: 'Insufficient HabitCoins' });
    }
    
    user.coins -= price;
    await user.save();
    res.json({ coins: user.coins });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/activity', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const logins = await LoginLog.find({ userId });
    const habits = await Habit.find({ userId });
    
    // Combine all unique dates of activity
    const activityDates = new Set();
    logins.forEach(l => activityDates.add(new Date(l.date).toDateString()));
    habits.forEach(h => {
      h.completedDates.forEach(d => activityDates.add(new Date(d).toDateString()));
    });

    res.json(Array.from(activityDates));
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
