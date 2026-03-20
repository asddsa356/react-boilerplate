import { Link } from 'react-router';
import { LoginForm } from '@/components/forms/LoginForm';
import { ROUTES } from '@/config/constants';

export function LoginPage() {
  return (
    <div>
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
        Вход в аккаунт
      </h2>
      <LoginForm />
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Нет аккаунта?{' '}
        <Link to={ROUTES.REGISTER} className="font-medium text-blue-600 hover:text-blue-500">
          Зарегистрироваться
        </Link>
      </p>
    </div>
  );
}
