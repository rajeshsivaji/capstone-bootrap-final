export interface Payment {
  id: number;
  familyId: number;
  amount: number;
  fine: number;
  paymentDate: Date;
  dueMonth: string; // 'YYYY-MM' format
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentMethod?: string;
  remarks?: string;
}