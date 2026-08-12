import { Link, useRouteError } from "react-router";

function ErrorPage() {
  const error = useRouteError();

  console.error(error);

  return (
    <section className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-white px-4 py-16 dark:bg-neutral-950">
      <div className="w-full max-w-xl text-center">
        {/* Error Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/40">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-8 w-8 text-red-600 dark:text-red-400"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m0 3.75h.008M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
            />
          </svg>
        </div>

        {/* Content */}
        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
          Something went wrong
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          We couldn't load this page
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
          Something unexpected happened. Please try again or return to the
          homepage.
        </p>

        {/* Error message - development friendly */}
        {error?.statusText && (
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
            {error.statusText}
          </p>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Try Again
          </button>

          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-200 dark:hover:bg-neutral-800"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ErrorPage;
