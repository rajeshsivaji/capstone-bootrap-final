export interface OutwardPayment {
  id: number;
  description: string;
  amount: number;
  invoiceNumber: string;
  vendorName: string;
  requestDate: Date;
  requestedBy: number; // User ID
  status: 'Pending' | 'Approved' | 'Rejected' | 'Paid';
  checkerUserId?: number;
  checkerComments?: string;
  approvalDate?: Date;
  paymentDate?: Date;
  category: 'Security' | 'Maintenance' | 'Utilities' | 'Salary' | 'Other';
}