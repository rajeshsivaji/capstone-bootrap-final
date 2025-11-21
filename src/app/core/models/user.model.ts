export interface User {
  id: number;
  username: string;
  password: string;
  role: 'Admin' | 'Maker' | 'Checker';
  email?: string;
}