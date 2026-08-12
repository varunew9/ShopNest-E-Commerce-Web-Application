import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-white px-4 py-16 dark:bg-neutral-950">
      <div className="mx-auto w-full max-w-xl text-center">
        {/* 404 */}
        <p className="text-8xl font-black tracking-tight text-blue-600 sm:text-9xl dark:text-blue-500">
          404
        </p>

        {/* Content */}
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
          Page not found
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
          Sorry, we couldn't find the page you're looking for. It may have been
          moved, deleted, or the URL might be incorrect.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Go to Home
          </Link>

          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-200 dark:hover:bg-neutral-800"
          >
            Browse Products
          </Link>
        </div>

        {/* Small helper text */}
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-500">
          Error code: 404
        </p>
      </div>
    </section>
  );
}

export default NotFoundPage;
