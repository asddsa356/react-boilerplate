import { Link } from 'react-router';
import { Button, Badge } from '@/components/ui';
import { ROUTES } from '@/config/constants';
import { useAuth } from '@/features/auth/hooks';

const features = [
  { title: 'TypeScript Strict', desc: 'Строгая типизация без any', badge: 'Core' },
  { title: 'React Router v7', desc: 'Файловая маршрутизация с layout-ами', badge: 'Routing' },
  { title: 'Zustand + React Query', desc: 'Клиентский и серверный стейт', badge: 'State' },
  { title: 'React Hook Form + Zod', desc: 'Валидация на лету', badge: 'Forms' },
  { title: 'Тёмная тема', desc: 'Системные настройки + ручной переключатель', badge: 'UI' },
  { title: 'Auth Guards', desc: 'Защита маршрутов + JWT mock', badge: 'Auth' },
];

/** Home / Landing page */
export function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          React Enterprise
          <span className="text-blue-600"> Boilerplate</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500 dark:text-gray-400">
          Продакшн-готовый стартер для React-приложений. Архитектура, которую не стыдно показать на код-ревью.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          {isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button size="lg">Перейти в дашборд</Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.REGISTER}>
                <Button size="lg">Начать</Button>
              </Link>
              <Link to={ROUTES.LOGIN}>
                <Button variant="secondary" size="lg">Войти</Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features grid */}
      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
          >
            <Badge variant="primary" className="mb-3">
              {feature.badge}
            </Badge>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div className="mt-20 text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-gray-400">Стек технологий</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS 4', 'Zustand', 'React Query', 'Zod'].map(
            (tech) => (
              <span
                key={tech}
                className="rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {tech}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
