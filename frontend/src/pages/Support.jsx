import React from 'react';
import LegalPage from './LegalPage';

const Support = () => {
  const content = [
    "Need help mastering your habits? Our team is here to support you in building your personal economy.",
    "Common issues include syncing habit data across devices, understanding the XP mechanics, or redeeming rewards in the Marketplace. We recommend checking the Dashboard tutorials for immediate guidance.",
    "For technical issues or account recovery, please email us at support@habiteconomy.io. We typically respond within 24 hours.",
    "You can also join our Community Hub to chat with other practitioners and share tips on ritual optimization."
  ];

  return <LegalPage title="Help & Support" content={content} />;
};

export default Support;
