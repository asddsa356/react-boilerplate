import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/ui';
import { useRegister } from '@/features/auth/hooks';
import { registerSchema, type RegisterFormData } from '@/features/auth/types';

export function RegisterForm() {
  const { mutate: registerUser, isPending, error } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerUser(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Имя"
        placeholder="Иван Иванов"
        error={errors.name?.message}
        {...register('name')}
      />

      <Input
        label="Email"
        type="email"
        placeholder="your@email.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Пароль"
        type="password"
        placeholder="••••••"
        error={errors.password?.message}
        {...register('password')}
      />

      <Input
        label="Подтвердите пароль"
        type="password"
        placeholder="••••••"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error instanceof Error ? error.message : 'Ошибка регистрации'}
        </p>
      )}

      <Button type="submit" isLoading={isPending} className="w-full">
        Зарегистрироваться
      </Button>
    </form>
  );
}
