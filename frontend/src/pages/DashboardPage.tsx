import React from 'react';
import { useQuery } from 'react-query';
import { getDashboardStats, DashboardStats } from '../services/reportApi';
import { AlertTriangle, Loader, BarChart2, Users, MessageSquare, DollarSign, CheckCircle, XCircle } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow">
    <div className="flex items-center">
      <div className="bg-blue-500 text-white p-3 rounded-full">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  </div>
);

const DashboardPage: React.FC = () => {
  const { data, error, isLoading } = useQuery<DashboardStats, Error>('dashboardStats', getDashboardStats);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="animate-spin h-8 w-8 text-blue-500" />
        <p className="ml-2">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4" role="alert">
        <div className="flex">
          <div className="py-1"><AlertTriangle className="h-6 w-6 text-red-500 mr-4" /></div>
          <div>
            <p className="font-bold">Error</p>
            <p>Could not fetch dashboard data. {error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Campaigns" value={data?.total_campaigns ?? 0} icon={<BarChart2 />} />
        <StatCard title="Total Contacts" value={data?.total_contacts ?? 0} icon={<Users />} />
        <StatCard title="Total SMS Sent" value={data?.total_sms_sent ?? 0} icon={<MessageSquare />} />
        <StatCard title="Total Cost" value={`$${(data?.total_cost ?? 0).toFixed(2)}`} icon={<DollarSign />} />
        <StatCard title="Overall Delivery Rate" value={`${(data?.overall_delivery_rate ?? 0).toFixed(2)}%`} icon={<CheckCircle />} />
        <StatCard title="Messages Delivered" value={data?.total_messages_delivered ?? 0} icon={<CheckCircle />} />
        <StatCard title="Messages Failed" value={data?.total_messages_failed ?? 0} icon={<XCircle />} />
      </div>
    </div>
  );
};

export default DashboardPage;