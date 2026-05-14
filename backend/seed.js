const mongoose = require('mongoose');
const User = require('./models/User');
const Habit = require('./models/Habit');
const Reward = require('./models/Reward');
const Completion = require('./models/Completion');
require('dotenv').config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Habit.deleteMany({});
    await Reward.deleteMany({});
    await Completion.deleteMany({});

    // Create Test User
    const testUser = new User({
      name: 'Test Pilot',
      email: 'test@example.com',
      password: 'password123',
      xp: 1250,
      coins: 450,
      level: 13,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
    });
    await testUser.save();

    // Create Marketplace Rewards
    const rewardData = [
      {
        title: 'Premium Yoga Membership',
        description: 'A 30-day all-access pass to top-tier digital sessions focused on stress reduction.',
        price: 450,
        category: 'Wellness',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFY4zaw5BubalI7i8t2V1YXiP53wYQ0oPvA7SCei8637eroWAsgh8M-_V4KD_4hi-BEM_YAymsA9V1IMubJzH8LBjVilTF5KdwHkr5l_Hl05I3HIb3ZdvNWM9P1CAoc1lZv0CZYGh1WiN4ntRSvvAFtk_gY5Xw58BZ81FRKv8BPheR26GkzX1vR5Wihav_DQTPKolKYxgsz_CqjcKFfBqJOOemMDkbxKPNRlGnHZJwesfRO9ZUX3TM3y1dK6FyVeDO73V4pRqUDg',
        categoryColor: 'bg-primary-container/90'
      },
      {
        id: 2,
        title: 'Artisan Coffee Bundle',
        description: 'Fresh roasted single-origin beans delivered to your workstation to fuel your focus.',
        price: 120,
        category: 'Break',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkRxpd2GEjmv09gR41EIbBqB3rVhBLTaikYx_kk0g0XS2IWSTAscYTJwfxHLoH_NxzI2RQT3gTXqCRVKS-8YhZwaN-4lg6DvmRWZpnttE5SkS0SdnpJ8-SHUQmyHVLSVS0tLxXGcP90k9xCtlGuxmiaSK2IxVuRSBk9NJ9CBo7nBAh0ofzAhKBV-OCiyZoZg5yHl4RLhaZwMHoY_QIYcj_-LQTmtBKfrSncFDoQfQu53AN1Hq0uoZlaTQjO6M5wAC1w3YJJc4mAw',
        categoryColor: 'bg-tertiary-container/90'
      },
      {
        title: 'Triple-A Game Credit',
        description: 'Digital gift card for Steam or PlayStation Store. Perfect for post-sprint decompression.',
        price: 850,
        category: 'Entertainment',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALjleU1_9kePV0DHtBag_rxrpw5T3e9lVqhDSEpW7-Vqk4Uj7id3Z2FKXVkAwsUozYqUMVwpHH7gTxmRnI_UjDQ3F1ggFxnVTuyiuWPZBgIDKFioM6Qud-okccjunC-RjEbgUf9hD5hjQG90556K0K15w_0AizPPFQSwidLskwrmK_eSD22wnraGJJwIHVdijuVumEivvj-SA_gClqn8IEgGoqlshlfT6mIsgHMD-LyUtgkX6Tmqf0lLeHL5H5-StYd_R1G3hzzg',
        categoryColor: 'bg-secondary-container/90'
      },
      {
        title: 'Technical Library Access',
        description: 'Unlock any 3 professional development ebooks from our curated clinician-to-dev list.',
        price: 600,
        category: 'Learning',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6b9ag4Fu-A6-GjQKAgCpDkkRHzMYeZszdMlsfb6pL_RLfUAWTdQ8Cz1vnBSvAak99VKY90bHKSeZZW2eTC6NxusQQT_DCxksBH6ipM4WjbkgWnONh28JLO3ToSsY4odJS0EX8bee66F2Dp6gi1B9KbVv3qN5PTCvwWQBPqyGZIjnacjJKlx7jzIF0ucFm0g31ZTOzFNx7IOeDIqBQ5w1LqhXGnwgpS42y3HhHnLDZJqloOVezPybTPom_BltuL2EiAJLQSW9Ieg',
        categoryColor: 'bg-primary-container/90'
      }
    ];
    await Reward.insertMany(rewardData);

    // Create Friend Users
    const friends = [];
    const names = ['Neural Ninja', 'Growth Guru', 'Zen Master', 'Code Crusader'];
    for (let name of names) {
      const u = new User({
        name,
        email: `${name.replace(' ', '').toLowerCase()}@example.com`,
        password: 'password123',
        xp: Math.floor(Math.random() * 2000),
        coins: Math.floor(Math.random() * 1000),
        level: Math.floor(Math.random() * 20) + 1,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
      });
      await u.save();
      friends.push(u._id);
    }

    // Add friends to test user
    testUser.friends = friends.slice(0, 2);
    await testUser.save();

    // Create Habits and Completions
    const habitData = [
      { name: 'Deep Work (Code)', category: 'Code', streak: 15, xpReward: 20, coinReward: 10 },
      { name: 'Morning Meditation', category: 'Mind', streak: 8, xpReward: 10, coinReward: 5 },
      { name: 'Hydration Protocol', category: 'Health', streak: 22, xpReward: 5, coinReward: 2 },
      { name: 'Investment Research', category: 'Wealth', streak: 4, xpReward: 30, coinReward: 15 }
    ];

    for (let data of habitData) {
      const completedDates = [];
      const today = new Date();
      
      const habit = new Habit({
        userId: testUser._id,
        ...data
      });
      
      // Add completions for the last 7 days
      for (let i = 0; i < 7; i++) {
        if (Math.random() > 0.3) {
          const d = new Date();
          d.setDate(today.getDate() - i);
          completedDates.push(d);
          
          // Create a Completion log
          await new Completion({
            userId: testUser._id,
            habitId: habit._id,
            date: d,
            xpEarned: habit.xpReward,
            coinsEarned: habit.coinReward
          }).save();
        }
      }

      habit.completedDates = completedDates;
      await habit.save();
    }

    console.log('Seed data created successfully!');
    console.log('Login with: test@example.com / password123');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
