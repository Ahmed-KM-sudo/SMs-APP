import { useQuery } from 'react-query';
import { getSmsQueue, SMSQueueItem } from '../services/taskApi';

const SMS_QUEUE_QUERY_KEY = 'smsQueue';

export const useSmsQueue = () => {
  return useQuery<SMSQueueItem[], Error>(SMS_QUEUE_QUERY_KEY, getSmsQueue, {
    refetchInterval: 5000, // Refetch every 5 seconds
  });
};