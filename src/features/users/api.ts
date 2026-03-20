import { apiClient } from '@/lib/axios';
import type { PaginatedResponse, ApiResponse } from '@/types/api';
import type { UserProfile, UsersQueryParams } from './types';

/** Fetch paginated list of users */
export async function getUsers(params?: UsersQueryParams): Promise<PaginatedResponse<UserProfile>> {
  const { data } = await apiClient.get<PaginatedResponse<UserProfile>>('/users', { params });
  return data;
}

/** Fetch single user by ID */
export async function getUserById(id: string): Promise<UserProfile> {
  const { data } = await apiClient.get<ApiResponse<UserProfile>>(`/users/${id}`);
  return data.data;
}
