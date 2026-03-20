import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { useAuthStore } from './store';
import { loginApi, registerApi, logoutApi } from './api';
import type { LoginFormData, RegisterFormData } from './types';
import { ROUTES } from '@/config/constants';

/** Hook for login mutation with side effects */
export function useLogin() {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginFormData) => loginApi(data),
    onSuccess: ({ user, tokens }) => {
      login(user, tokens.accessToken);
      void navigate(ROUTES.DASHBOARD);
    },
  });
}

/** Hook for register mutation */
export function useRegister() {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterFormData) => registerApi(data),
    onSuccess: ({ user, tokens }) => {
      login(user, tokens.accessToken);
      void navigate(ROUTES.DASHBOARD);
    },
  });
}

/** Hook for logout */
export function useLogout() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      logout();
      void navigate(ROUTES.LOGIN);
    },
  });
}

/** Convenience hook — most components just need these */
export function useAuth() {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  return { user, isAuthenticated, isLoading };
}
