import { sleep, generateId } from '@/lib/utils';
import type { LoginFormData, RegisterFormData, User, AuthTokens } from './types';

/**
 * Mock auth API.
 *
 * Replace these functions with real API calls when connecting to a backend.
 * The mock simulates network latency and returns realistic data shapes.
 */

const MOCK_USER: User = {
  id: '1',
  name: 'Иван Шаров',
  email: 'ivan@example.com',
  role: 'admin',
  avatar: undefined,
  createdAt: '2024-01-15T10:30:00Z',
};

export async function loginApi(data: LoginFormData): Promise<{ user: User; tokens: AuthTokens }> {
  // Simulate network delay
  await sleep(800);

  // Mock validation — in production this would be server-side
  if (data.email === 'error@test.com') {
    throw new Error('Неверный email или пароль');
  }

  return {
    user: { ...MOCK_USER, email: data.email },
    tokens: {
      accessToken: `mock-jwt-${generateId()}`,
      refreshToken: `mock-refresh-${generateId()}`,
    },
  };
}

export async function registerApi(
  data: RegisterFormData,
): Promise<{ user: User; tokens: AuthTokens }> {
  await sleep(1000);

  return {
    user: {
      ...MOCK_USER,
      id: generateId(),
      name: data.name,
      email: data.email,
    },
    tokens: {
      accessToken: `mock-jwt-${generateId()}`,
      refreshToken: `mock-refresh-${generateId()}`,
    },
  };
}

export async function getMe(): Promise<User> {
  await sleep(300);
  return MOCK_USER;
}

export async function logoutApi(): Promise<void> {
  await sleep(200);
}
