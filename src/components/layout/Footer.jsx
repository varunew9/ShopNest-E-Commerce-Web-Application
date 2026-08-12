import { Link } from "react-router";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        {/* Brand */}
        <div>
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-50"
          >
            ShopNest
          </Link>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Quality products for everyday life.
          </p>
        </div>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <li>
              <Link
                to="/products"
                className="rounded text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-400 dark:hover:text-blue-400"
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/search"
                className="rounded text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-400 dark:hover:text-blue-400"
              >
                Search
              </Link>
            </li>

            <li>
              <Link
                to="/cart"
                className="rounded text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-400 dark:hover:text-blue-400"
              >
                Cart
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-slate-200 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-slate-500 sm:px-6 md:text-left lg:px-8 dark:text-slate-500">
          © {new Date().getFullYear()} ShopNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
