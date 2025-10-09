import React from 'react';
import SmsQueueTable from '../components/messages/SmsQueueTable';

const SmsQueuePage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">SMS Queue</h1>
      <p className="mb-6 text-gray-600">This page shows messages currently in the queue for sending. It updates automatically every 5 seconds.</p>
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <SmsQueueTable />
      </div>
    </div>
  );
};

export default SmsQueuePage;