import React from 'react';
import LegalPage from './LegalPage';

const PrivacyPolicy = () => {
  const content = [
    "At Habit Economy, we take your privacy seriously. This policy describes how we collect, use, and protect your personal data when you use our gamified habit-building platform.",
    "We collect information you provide directly, such as your name, email address, and the habits you choose to track. We also track your performance data (XP, coins, level) to provide the core experience of the app.",
    "Your data is stored securely and is never sold to third parties. We use your information solely to improve our services and to facilitate the social features (leaderboards, community) that you opt into.",
    "You have the right to request a copy of your data or ask for its deletion at any time by contacting our support team."
  ];

  return <LegalPage title="Privacy Policy" content={content} />;
};

export default PrivacyPolicy;
