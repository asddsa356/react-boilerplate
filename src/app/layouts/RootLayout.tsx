import { Outlet } from 'react-router';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';

/** Root layout with header and footer — used for public pages */
export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
