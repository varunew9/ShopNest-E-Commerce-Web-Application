import ProductCard from "../../../components/ui/ProductCard";

function ProductGrid({ products = [] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-neutral-700 dark:bg-neutral-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-neutral-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-7 w-7 fill-none stroke-slate-400"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="m21 21-4.35-4.35" />
            <circle cx="11" cy="11" r="6.5" />
          </svg>
        </div>

        <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
          No products found
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          We couldn't find any products to display right now.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
