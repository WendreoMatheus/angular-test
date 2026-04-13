export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'user' | 'manager';
  displayName: string;
  passwordHash?: string;
  ssn?: string;
  createdAt: string;
}
