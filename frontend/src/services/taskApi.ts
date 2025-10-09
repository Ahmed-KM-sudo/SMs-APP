import api from './api';

export interface SMSQueueItem {
  id: number;
  campaign_id: number;
  contact_id: number;
  message_content: string;
  scheduled_at: string;
  status: string;
  attempts: number;
  error_message?: string;
  created_at: string;
  processed_at?: string;
}

export const getSmsQueue = async (): Promise<SMSQueueItem[]> => {
  const response = await api.get<SMSQueueItem[]>('/tasks/sms-queue');
  return response.data;
};

export interface TaskStatus {
  active: number;
  pending: number;
  scheduled: number;
  total_processed: number;
}

export const getTaskStatus = async (): Promise<TaskStatus> => {
  const response = await api.get<TaskStatus>('/tasks/status');
  return response.data;
};