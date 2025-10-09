import React from 'react';
import MessageHistoryTable from '../components/messages/MessageHistoryTable';

const MessageLogsPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Message Logs</h1>
      <p className="mb-6 text-gray-600">Here you can see the history of all messages sent through the platform.</p>
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <MessageHistoryTable />
      </div>
    </div>
  );
};

export default MessageLogsPage;