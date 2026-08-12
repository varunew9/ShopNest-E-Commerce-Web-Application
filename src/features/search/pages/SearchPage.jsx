import { useEffect, useState } from "react";
import { Link } from "react-router";
import useProductStore from "../../../store/productStore";
import ProductGrid from "../../products/components/ProductGrid";

function SearchPage() {
  const products = useProductStore((state) => state.products);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchQuery, setSearchQuery] = useState(null);

  // -------------------------
  // Fetch Products
  // -------------------------

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  // -------------------------
  // Filter Products
  // -------------------------

  const filteredItems =
    searchQuery === null
      ? []
      : products.filter((item) => {
          const search = searchQuery.trim().toLowerCase();

          return (
            item.title.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search)
          );
        });

  // -------------------------
  // Handlers
  // -------------------------

  function handleInputChange(event) {
    setSearchTerm(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSearchQuery(searchTerm);
  }

  // -------------------------
  // Content
  // -------------------------

  let content = (
    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-neutral-700 dark:bg-neutral-900">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm dark:bg-neutral-800">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-7 w-7 text-slate-400 dark:text-slate-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-50">
        Enter a search term
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
        Search by product name or category to find what you're looking for.
      </p>
    </div>
  );

  // -------------------------
  // Loading State
  // -------------------------

  if (isLoading && products.length === 0) {
    content = (
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600 dark:border-neutral-700 dark:border-t-blue-500" />

        <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
          Loading products...
        </p>
      </div>
    );
  }

  // -------------------------
  // Error State
  // -------------------------

  if (error && products.length === 0) {
    content = (
      <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center dark:border-red-950 dark:bg-red-950/20">
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
          Unable to load products
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
          {error}
        </p>

        <button
          type="button"
          onClick={fetchProducts}
          className="mt-5 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Try Again
        </button>
      </div>
    );
  }

  // -------------------------
  // Search Results
  // -------------------------

  if (searchQuery !== null && filteredItems.length > 0) {
    content = <ProductGrid products={filteredItems} />;
  }

  // -------------------------
  // No Results
  // -------------------------

  if (searchQuery !== null && filteredItems.length === 0) {
    content = (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-neutral-700 dark:bg-neutral-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm dark:bg-neutral-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-7 w-7 text-slate-400 dark:text-slate-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-50">
          No products found
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
          We couldn't find any products matching{" "}
          <span className="font-semibold text-slate-900 dark:text-slate-200">
            "{searchQuery}"
          </span>
          .
        </p>

        <button
          type="button"
          onClick={() => {
            setSearchTerm("");
            setSearchQuery(null);
          }}
          className="mt-6 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Clear Search
        </button>
      </div>
    );
  }

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Page Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            Search
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Find your products
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            Search our collection and find the products you're looking for.
          </p>
        </div>

        {/* Search Form */}
        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <label htmlFor="search" className="sr-only">
                Search products
              </label>

              {/* Search Icon */}
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 dark:text-slate-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </div>

              <input
                type="search"
                id="search"
                name="search"
                value={searchTerm}
                onChange={handleInputChange}
                placeholder="Search products..."
                autoComplete="off"
                className="h-12 w-full rounded-lg border border-slate-300 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
              />
            </div>

            <button
              type="submit"
              className="h-12 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Search
            </button>
          </div>
        </form>

        {/* Search Results Header */}
        {searchQuery !== null && (
          <div className="mt-10 flex items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-neutral-800">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                Search results
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Results for "{searchQuery}"
              </p>
            </div>

            <span className="text-sm text-slate-500 dark:text-slate-400">
              {filteredItems.length}{" "}
              {filteredItems.length === 1 ? "product" : "products"}
            </span>
          </div>
        )}

        {/* Content */}
        {content}

        {/* Back to Products */}
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span aria-hidden="true">←</span>
            Browse all products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default SearchPage;
