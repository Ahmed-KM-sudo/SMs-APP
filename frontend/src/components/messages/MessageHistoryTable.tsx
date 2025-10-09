import React from 'react';
import { useMessages } from '../../hooks/useMessages';
import { Message } from '../../services/messageApi';

const StatusBadge: React.FC<{ status: Message['statut_livraison'] }> = ({ status }) => {
  const statusClasses = {
    delivered: 'bg-green-100 text-green-800',
    sent: 'bg-blue-100 text-blue-800',
    pending: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800',
    bounced: 'bg-purple-100 text-purple-800',
  };
  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

const MessageHistoryTable: React.FC = () => {
  const { data: messages, isLoading, isError } = useMessages();

  if (isLoading) return <p>Loading messages...</p>;
  if (isError) return <p className="text-red-500">Error loading messages.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {messages?.map((message) => (
            <tr key={message.id_message}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{message.id_contact}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{message.contenu}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={message.statut_livraison} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(message.date_envoi).toLocaleString()}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{message.id_campagne}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MessageHistoryTable;