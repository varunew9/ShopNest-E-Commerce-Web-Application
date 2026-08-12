import { useEffect } from "react";
import useProductStore from "../../../store/productStore";
import ProductGrid from "../components/ProductGrid";
import { useState } from "react";

function ProductsPage() {
  const products = useProductStore((state) => state.products);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);

  const fetchProducts = useProductStore((state) => state.fetchProducts);

  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);
  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  if (isLoading && products.length === 0) {
    return (
      <section className="bg-white px-4 py-12 dark:bg-neutral-950 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <div
                className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 dark:border-neutral-700 dark:border-t-blue-500"
                aria-hidden="true"
              />

              <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                Loading products...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // -------------------------
  // Error State
  // -------------------------

  if (error && products.length === 0) {
    return (
      <section className="bg-white px-4 py-12 dark:bg-neutral-950 sm:py-16">
        <div className="mx-auto flex min-h-[400px] max-w-xl items-center justify-center">
          <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/60">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6 text-red-600 dark:text-red-400"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m0 3.75h.008M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
                />
              </svg>
            </div>

            <h1 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
              Unable to load products
            </h1>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchProducts}
              className="mt-5 cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      {/* Hero */}
      <div className="border-b border-slate-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 h-[270px]">
        <div className="mx-auto max-w-7xl px-4 py-8 h-[270px]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
              New collection
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-slate-50">
              Discover products you'll love.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 dark:text-slate-400">
              Explore our collection of carefully selected products for everyday
              life. Find something useful, stylish, and made for you.
            </p>
          </div>
        </div>
      </div>

      {/* Filter by category */}
      <div className="mx-auto max-w-7xl px-4 py-1 ">
        <div className="mt-4 overflow-x-auto">
          <div className="flex min-w-max gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Our collection
            </p>

            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Featured products
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Browse our latest products and find your next favorite.
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-neutral-800 dark:text-slate-300">
            {products.length} products
          </span>
        </div>

        <ProductGrid products={filteredProducts} />
      </div>
    </section>
  );
}

export default ProductsPage;
