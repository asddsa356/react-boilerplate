import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../hooks';
import { ROUTES } from '@/config/constants';
import { Spinner } from '@/components/ui';

/**
 * Protects routes that require authentication.
 * Redirects to login with return URL preserved.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // Preserve intended destination for post-login redirect
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
