import { Navigate } from 'react-router';
import { useAuth } from '../hooks';
import { ROUTES } from '@/config/constants';

/**
 * Prevents authenticated users from accessing auth pages.
 * Already logged in? → redirect to dashboard.
 */
export function GuestGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <>{children}</>;
}
