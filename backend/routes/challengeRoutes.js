const express = require('express');
const router = express.Router();
const Challenge = require('../models/Challenge');
const auth = require('../middleware/auth');

// Get all challenges for the current user
router.get('/', auth, async (req, res) => {
  try {
    const challenges = await Challenge.find({
      $or: [
        { participants: req.user.userId },
        { creator: req.user.userId },
        { invitedParticipants: req.user.userId }
      ]
    }).populate('participants', 'name avatar xp level')
      .populate('invitedParticipants', 'name avatar xp level')
      .populate('creator', 'name avatar');
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new challenge (can include invited friend)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, duration, type, inviteFriendId } = req.body;
    const challenge = new Challenge({
      title,
      description,
      duration,
      type,
      creator: req.user.userId,
      participants: [req.user.userId],
      invitedParticipants: inviteFriendId ? [inviteFriendId] : [],
      status: 'pending',
      startDate: new Date(),
      endDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000)
    });
    await challenge.save();
    res.status(201).json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Accept a challenge invite
router.post('/:id/accept', auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ error: 'Challenge not found' });
    
    if (!challenge.invitedParticipants.includes(req.user.userId)) {
      return res.status(400).json({ message: 'No invitation found' });
    }
    
    // Move from invited to participants
    challenge.invitedParticipants = challenge.invitedParticipants.filter(id => id.toString() !== req.user.userId);
    challenge.participants.push(req.user.userId);
    await challenge.save();
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Decline a challenge invite
router.post('/:id/decline', auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ error: 'Challenge not found' });
    
    challenge.invitedParticipants = challenge.invitedParticipants.filter(id => id.toString() !== req.user.userId);
    await challenge.save();
    res.json({ message: 'Invitation declined' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Join a public challenge
router.post('/:id/join', auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ error: 'Challenge not found' });
    
    if (challenge.participants.includes(req.user.userId)) {
      return res.status(400).json({ message: 'Already a participant' });
    }
    
    challenge.participants.push(req.user.userId);
    await challenge.save();
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get discovery challenges (challenges to join)
router.get('/discovery', auth, async (req, res) => {
  try {
    const challenges = await Challenge.find({
      participants: { $ne: req.user.userId },
      invitedParticipants: { $ne: req.user.userId },
      status: 'pending'
    }).populate('creator', 'name avatar').limit(5);
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark challenge as completed by user
router.post('/:id/complete', auth, async (req, res) => {
  try {
    const User = require('../models/User'); // Import User model
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ error: 'Challenge not found' });
    
    if (!challenge.participants.includes(req.user.userId)) {
      return res.status(400).json({ message: 'Not a participant' });
    }

    if (!challenge.completedParticipants.includes(req.user.userId)) {
      challenge.completedParticipants.push(req.user.userId);
      
      // Update User Streak
      const user = await User.findById(req.user.userId);
      if (user) {
        const today = new Date().setHours(0,0,0,0);
        const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate).setHours(0,0,0,0) : null;
        
        if (lastActive !== today) {
          user.currentOverallStreak += 1;
          if (user.currentOverallStreak > user.bestStreak) {
            user.bestStreak = user.currentOverallStreak;
          }
          user.lastActiveDate = new Date();
          await user.save();
        }
      }

      // If all participants completed, mark challenge as completed
      if (challenge.completedParticipants.length === challenge.participants.length) {
        challenge.status = 'completed';
      }
      
      await challenge.save();
    }
    
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
