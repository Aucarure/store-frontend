export interface User {
  id: number;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
