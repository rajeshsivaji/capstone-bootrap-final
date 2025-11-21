export interface Activity {
  id: number;
  title: string;
  description: string;
  startDate: Date;
  endDate?: Date;
  estimatedCost: number;
  actualCost?: number;
  status: 'Planned' | 'In Progress' | 'Completed' | 'Cancelled';
  category: 'Maintenance' | 'Event' | 'Improvement' | 'Emergency' | 'Other';
  createdBy: number;
  createdDate: Date;
}