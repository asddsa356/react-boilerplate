import { BrowserRouter, Routes, Route } from 'react-router';

// Layouts
import { RootLayout } from '@/app/layouts/RootLayout';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { DashboardLayout } from '@/app/layouts/DashboardLayout';

// Pages
import { HomePage } from '@/app/routes/index';
import { LoginPage } from '@/app/routes/auth/login';
import { RegisterPage } from '@/app/routes/auth/register';
import { DashboardPage } from '@/app/routes/dashboard';
import { NotFoundPage } from '@/app/routes/not-found';

// Guards
import { AuthGuard } from '@/features/auth/guards/AuthGuard';
import { GuestGuard } from '@/features/auth/guards/GuestGuard';

/**
 * Application router.
 *
 * Route hierarchy:
 * - / → RootLayout (public pages with header/footer)
 * - /auth/* → AuthLayout (centered, minimal)
 * - /dashboard → DashboardLayout (sidebar + auth guard)
 * - * → 404
 */
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Auth routes — redirect away if already logged in */}
        <Route
          element={
            <GuestGuard>
              <AuthLayout />
            </GuestGuard>
          }
        >
          <Route path="auth/login" element={<LoginPage />} />
          <Route path="auth/register" element={<RegisterPage />} />
        </Route>

        {/* Protected routes — require authentication */}
        <Route
          element={
            <AuthGuard>
              <DashboardLayout />
            </AuthGuard>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
