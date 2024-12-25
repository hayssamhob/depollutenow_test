import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';
import { Button } from '../ui/button';

function ErrorBoundary() {
  const error = useRouteError();
  
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <p className="text-base font-semibold text-indigo-600">404</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Page not found</h1>
            <p className="mt-6 text-base leading-7 text-gray-600">Sorry, we couldn't find the page you're looking for.</p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/">
                <Button>Go back home</Button>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    if (error.status === 401) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <p className="text-base font-semibold text-indigo-600">401</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Unauthorized</h1>
            <p className="mt-6 text-base leading-7 text-gray-600">Please log in to access this page.</p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/auth">
                <Button>Log in</Button>
              </Link>
              <Link to="/">
                <Button variant="outline">Go back home</Button>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    if (error.status === 503) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <p className="text-base font-semibold text-indigo-600">503</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Service Unavailable</h1>
            <p className="mt-6 text-base leading-7 text-gray-600">Sorry, we're having some technical difficulties. Please try again later.</p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/">
                <Button>Go back home</Button>
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  // Generic error boundary fallback
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-base font-semibold text-indigo-600">Error</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Something went wrong</h1>
        <p className="mt-6 text-base leading-7 text-gray-600">An unexpected error occurred. Please try again later.</p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link to="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;
