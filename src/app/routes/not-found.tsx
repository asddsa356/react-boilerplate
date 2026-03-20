import { Link } from 'react-router';
import { Button } from '@/components/ui';
import { ROUTES } from '@/config/constants';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="text-8xl font-bold text-gray-200 dark:text-gray-700">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Страница не найдена
      </h2>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        Запрашиваемая страница не существует или была удалена.
      </p>
      <Link to={ROUTES.HOME} className="mt-6">
        <Button>На главную</Button>
      </Link>
    </div>
  );
}
