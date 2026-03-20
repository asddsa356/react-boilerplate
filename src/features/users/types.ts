export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
  lastLoginAt?: string;
}

export interface UsersQueryParams {
  page?: number;
  perPage?: number;
  search?: string;
  role?: 'user' | 'admin';
}
