import { Outlet } from 'react-router';

/** Centered layout for auth pages — minimal chrome, focused UX */
export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🚀</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            React Enterprise Boilerplate
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
