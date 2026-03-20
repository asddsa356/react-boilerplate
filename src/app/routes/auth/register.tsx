import { Link } from 'react-router';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { ROUTES } from '@/config/constants';

export function RegisterPage() {
  return (
    <div>
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
        Регистрация
      </h2>
      <RegisterForm />
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Уже есть аккаунт?{' '}
        <Link to={ROUTES.LOGIN} className="font-medium text-blue-600 hover:text-blue-500">
          Войти
        </Link>
      </p>
    </div>
  );
}
