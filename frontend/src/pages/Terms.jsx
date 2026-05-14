import React from 'react';
import LegalPage from './LegalPage';

const TermsOfService = () => {
  const content = [
    "By accessing or using Habit Economy, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.",
    "Users are responsible for maintaining the confidentiality of their accounts and for all activities that occur under their credentials.",
    "Habit Economy provides a platform for habit tracking and gamification. While we strive for accuracy, we are not responsible for any personal or professional decisions made based on the data provided by the app.",
    "We reserve the right to modify or terminate the service for any reason, without notice, at any time."
  ];

  return <LegalPage title="Terms of Service" content={content} />;
};

export default TermsOfService;
