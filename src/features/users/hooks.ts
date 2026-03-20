import { useQuery } from '@tanstack/react-query';
import { getUsers, getUserById } from './api';
import { QUERY_KEYS } from '@/config/constants';
import type { UsersQueryParams } from './types';

/** Hook for fetching paginated users list */
export function useUsers(params?: UsersQueryParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.USERS, params],
    queryFn: () => getUsers(params),
  });
}

/** Hook for fetching a single user */
export function useUser(id: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.USER, id],
    queryFn: () => getUserById(id),
    enabled: !!id,
  });
}
