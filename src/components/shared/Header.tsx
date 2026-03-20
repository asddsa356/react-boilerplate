import { Link } from 'react-router';
import { useAuth, useLogout } from '@/features/auth/hooks';
import { ThemeToggle } from './ThemeToggle';
import { Avatar, Button } from '@/components/ui';
import { ROUTES } from '@/config/constants';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const { mutate: logout, isPending } = useLogout();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {/* Mobile menu button — only shown when onMenuToggle is provided */}
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
              aria-label="Открыть меню"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <Link to={ROUTES.HOME} className="text-xl font-bold text-gray-900 dark:text-white">
            🚀 Boilerplate
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <Avatar name={user.name} size="sm" />
              <span className="hidden text-sm font-medium text-gray-700 dark:text-gray-300 sm:block">
                {user.name}
              </span>
              <Button variant="ghost" size="sm" onClick={() => logout()} isLoading={isPending}>
                Выйти
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">Войти</Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button variant="primary" size="sm">Регистрация</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
