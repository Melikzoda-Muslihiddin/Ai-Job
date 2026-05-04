import { type FallbackProps } from 'react-error-boundary';

export function GlobalErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f3f2ef] dark:bg-black p-4 text-center">
      <div className="bg-white dark:bg-[#1d2226] p-8 rounded-lg shadow-sm border border-gray-200 dark:border-white/10 max-w-md w-full">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Oops! Something went wrong.</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          An unexpected error occurred in the application.
        </p>
        <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-left overflow-auto text-sm text-red-500 mb-6 font-mono">
          {error instanceof Error ? error.message : String(error)}
        </div>
        <button
          onClick={resetErrorBoundary}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
