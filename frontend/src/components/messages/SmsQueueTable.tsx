import React from 'react';
import { useSmsQueue } from '../../hooks/useSmsQueue';
import { SMSQueueItem } from '../../services/taskApi';

const StatusBadge: React.FC<{ status: SMSQueueItem['status'] }> = ({ status }) => {
  const statusClasses = {
    processing: 'bg-blue-100 text-blue-800',
    pending: 'bg-yellow-100 text-yellow-800',
    sent: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
  };
  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

const SmsQueueTable: React.FC = () => {
  const { data: queueItems, isLoading, isError } = useSmsQueue();

  if (isLoading) return <p>Loading SMS queue...</p>;
  if (isError) return <p className="text-red-500">Error loading SMS queue.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attempts</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scheduled At</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {queueItems?.map((item) => (
            <tr key={item.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.campaign_id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.contact_id}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={item.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.attempts}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(item.scheduled_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SmsQueueTable;