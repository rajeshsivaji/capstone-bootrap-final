export interface EmailReminder {
  id?: string;
  type: 'payment_due' | 'payment_overdue' | 'activity_deadline' | 'custom';
  recipientEmail: string;
  recipientName: string;
  subject: string;
  message: string;
  scheduledDate: string;
  status: 'pending' | 'sent' | 'failed';
  createdAt?: string;
  sentAt?: string;
  relatedId?: string;
}