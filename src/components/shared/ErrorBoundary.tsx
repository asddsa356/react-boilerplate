import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Catches render errors and displays a recovery UI.
 * Class component because React hooks don't support error boundaries yet.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // In production, send to error tracking service (Sentry, etc.)
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-8">
          <div className="text-6xl">💥</div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Что-то пошло не так
          </h2>
          <p className="max-w-md text-center text-gray-500 dark:text-gray-400">
            Произошла непредвиденная ошибка. Попробуйте обновить страницу.
          </p>
          {import.meta.env.DEV && this.state.error && (
            <pre className="mt-4 max-w-lg overflow-auto rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-300">
              {this.state.error.message}
            </pre>
          )}
          <Button onClick={this.handleReset} variant="primary">
            Попробовать снова
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
