import { useQuery } from 'react-query';
import { getMessages, Message } from '../services/messageApi';

const MESSAGES_QUERY_KEY = 'messages';

export const useMessages = () => {
  return useQuery<Message[], Error>(MESSAGES_QUERY_KEY, getMessages);
};