import { Link, useParams } from "react-router";
import { useEffect } from "react";
import useProductStore from "../../../store/productStore";
import useCartStore from "../../../store/cartStore";

function ProductDetailPage() {
  const { id } = useParams();

  // console.log(id);

  const selectedProduct = useProductStore((state) => state.selectedProduct);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);
  const fetchProductById = useProductStore((state) => state.fetchProductById);

  // const cartItems = useCartStore((state) => state.cartItems);
  const addToCart = useCartStore((state) => state.addToCart);
  const cartItems = useCartStore((state) => state.cartItems);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  useEffect(() => {
    if (!id) return;

    fetchProductById(id);
  }, [id, fetchProductById]);

  const selectedCartItem = cartItems.find(
    (item) => item.id === selectedProduct?.id
  );

  const quantity = selectedCartItem?.quantity ?? 1;

  // -------------------------
  // Loading State
  // -------------------------

  if (isLoading && selectedProduct === null) {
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
                Loading product...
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

  if (error && selectedProduct === null) {
    return (
      <section className="bg-white px-4 py-12 dark:bg-neutral-950 sm:py-16">
        <div className="mx-auto flex min-h-[400px] max-w-xl items-center justify-center">
          <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <h1 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
              Unable to load product
            </h1>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => fetchProductById(id)}
              className="mt-5 cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Don't render product UI until product exists
  if (!selectedProduct) {
    return null;
  }

  return (
    <section className="bg-white dark:bg-neutral-950">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 dark:border-neutral-800">
        <nav
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <li>
              <Link
                to="/"
                className="rounded hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-blue-400"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                to="/products"
                className="rounded hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-blue-400"
              >
                Products
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li
              className="max-w-[220px] truncate font-medium text-slate-700 dark:text-slate-300"
              aria-current="page"
            >
              Product {id}
            </li>
          </ol>
        </nav>
      </div>

      {/* Product */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Product Image */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex aspect-square items-center justify-center p-8 sm:p-12 lg:p-16">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                width="450"
                height="450"
                loading="lazy"
                className="h-full w-full object-contain w-[316px]  h-[316px] lg:w-[450px] lg:h-[450px]"
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
              {selectedProduct.category}
            </span>

            {/* Title */}
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-slate-50">
              {selectedProduct.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-1.5 dark:bg-amber-950/30"
                role="img"
                aria-label={`Rated ${selectedProduct.rating.rate} out of 5`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-amber-400"
                  aria-hidden="true"
                >
                  <path d="m12 2.5 2.94 5.95 6.56.95-4.75 4.63 1.12 6.53L12 17.48l-5.87 3.08 1.12-6.53L2.5 9.4l6.56-.95L12 2.5Z" />
                </svg>

                <span className="text-sm font-bold text-amber-700 dark:text-amber-400">
                  {selectedProduct.rating.rate}
                </span>
              </div>

              <span className="text-sm text-slate-500 dark:text-slate-400">
                {selectedProduct.rating.count} reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                ${selectedProduct.price.toFixed(2)}
              </span>
            </div>

            <div className="my-6 h-px bg-slate-200 dark:bg-neutral-800" />

            {/* Description */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-slate-50">
                Description
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {selectedProduct.description}
              </p>
            </div>

            {/* Quantity + Cart */}
            <div className="mt-8">
              <label
                htmlFor="quantity"
                className="text-sm font-semibold text-slate-900 dark:text-slate-50"
              >
                Quantity
              </label>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <div className="flex h-12 w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-4 sm:w-32 dark:border-neutral-700 dark:bg-neutral-900">
                  {/* Decrease */}
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(selectedProduct.id)}
                    disabled={!selectedCartItem || quantity <= 1}
                    aria-label="Decrease quantity"
                    className="rounded p-1 text-slate-500 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:text-slate-50"
                  >
                    −
                  </button>

                  {/* Quantity */}
                  <span
                    id="quantity"
                    className="text-sm font-semibold text-slate-900 dark:text-slate-50"
                  >
                    {quantity}
                  </span>

                  {/* Increase */}
                  <button
                    type="button"
                    onClick={() => increaseQuantity(selectedProduct.id)}
                    disabled={!selectedCartItem}
                    aria-label="Increase quantity"
                    className="rounded p-1 text-slate-500 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:text-slate-50"
                  >
                    +
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  type="button"
                  onClick={() => addToCart(selectedProduct)}
                  className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Add to cart
                </button>
              </div>
            </div>

            {/* Product Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  Free shipping
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  On orders over $50
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  Secure payment
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  100% secure checkout
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                  Easy returns
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  30-day return policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
