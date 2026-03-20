import { Card, CardBody, Badge } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks';
import { formatRelativeTime } from '@/lib/utils';

const stats = [
  { label: 'Пользователи', value: '2,847', change: '+12%', trend: 'up' as const },
  { label: 'Доход', value: '₽1.2M', change: '+8%', trend: 'up' as const },
  { label: 'Заказы', value: '384', change: '-3%', trend: 'down' as const },
  { label: 'Конверсия', value: '3.2%', change: '+0.5%', trend: 'up' as const },
];

const recentActivity = [
  { id: '1', text: 'Новый пользователь зарегистрировался', time: new Date(Date.now() - 300000).toISOString(), type: 'info' as const },
  { id: '2', text: 'Заказ #1234 оплачен', time: new Date(Date.now() - 1800000).toISOString(), type: 'success' as const },
  { id: '3', text: 'Ошибка интеграции с API', time: new Date(Date.now() - 3600000).toISOString(), type: 'danger' as const },
  { id: '4', text: 'Обновление системы завершено', time: new Date(Date.now() - 7200000).toISOString(), type: 'warning' as const },
];

/** Dashboard page with stats and activity */
export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Привет, {user?.name || 'пользователь'} 👋
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Вот что происходит сегодня
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardBody>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <Badge variant={stat.trend === 'up' ? 'success' : 'danger'}>
                  {stat.change}
                </Badge>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Recent activity */}
      <Card>
        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Последняя активность
          </h2>
        </div>
        <CardBody className="p-0">
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentActivity.map((item) => (
              <li key={item.id} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <Badge variant={item.type}>
                    {item.type === 'info' && 'Инфо'}
                    {item.type === 'success' && 'Успех'}
                    {item.type === 'danger' && 'Ошибка'}
                    {item.type === 'warning' && 'Внимание'}
                  </Badge>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item.text}</span>
                </div>
                <span className="text-xs text-gray-400">{formatRelativeTime(item.time)}</span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}
