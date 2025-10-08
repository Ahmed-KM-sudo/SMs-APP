import api from './api';

export interface Message {
  id_message: number;
  contenu: string;
  date_envoi: string;
  statut_livraison: 'pending' | 'sent' | 'delivered' | 'failed' | 'bounced';
  identifiant_expediteur: string;
  external_message_id?: string;
  error_message?: string;
  cost?: number;
  id_liste: number;
  id_contact: number;
  id_campagne: number;
  created_at: string;
}

export const getMessages = async (): Promise<Message[]> => {
  const response = await api.get<Message[]>('/messages/');
  return response.data;
};