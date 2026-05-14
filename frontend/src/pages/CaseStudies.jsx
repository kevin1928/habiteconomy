import React from 'react';
import LegalPage from './LegalPage';

const CaseStudies = () => {
  const content = [
    "Discover how individuals and teams are using the Habit Economy to achieve peak performance and sustainable growth.",
    "Case Study 1: The Solo Developer - How Marcus used the gamified system to ship 4 side projects in 6 months by maintaining a 100-day 'Code & Refactor' ritual.",
    "Case Study 2: The Enterprise Team - A marketing agency reduced burnout and increased output by 25% by implementing shared 'Deep Work' and 'Creative Flow' synergies.",
    "Case Study 3: The Student Architect - How a design student managed their final year project by treating every milestone as a high-reward quest."
  ];

  return <LegalPage title="Success Stories" content={content} />;
};

export default CaseStudies;
