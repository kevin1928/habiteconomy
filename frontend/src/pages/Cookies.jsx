import React from 'react';
import LegalPage from './LegalPage';

const CookiePolicy = () => {
  const content = [
    "Habit Economy uses cookies and similar technologies to provide a personalized experience and to analyze how our platform is used.",
    "Essential cookies are required for the app to function properly (e.g., keeping you logged in). Analytic cookies help us understand which features are most popular so we can focus our development efforts.",
    "By using our site, you consent to the use of cookies as described in this policy. You can manage your cookie preferences through your browser settings."
  ];

  return <LegalPage title="Cookie Policy" content={content} />;
};

export default CookiePolicy;
