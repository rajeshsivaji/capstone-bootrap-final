export interface Family {
  id: number;
  ownerName: string;
  apartmentNo: string;
  email: string;
  phone: string;
  monthlyDue: number;
  joinDate?: Date;
  isActive: boolean;
}