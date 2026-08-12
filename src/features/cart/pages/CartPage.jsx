import { Link } from "react-router";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import useCartStore from "../../../store/cartStore";

function CartPage() {
  const cartItems = useCartStore((state) => state.cartItems);

  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Page Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            Shopping bag
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Your Cart
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            Review your selected products before proceeding to checkout.
          </p>
        </div>

        {/* Cart */}
        {cartItems.length > 0 ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
            {/* Items */}
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    Cart Items
                  </h2>

                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {cartItems.length}{" "}
                    {cartItems.length === 1 ? "product" : "products"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const confirmed = window.confirm(
                      "Are you sure you want to clear your cart?"
                    );

                    if (confirmed) {
                      clearCart();
                    }
                  }}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:text-red-400 dark:hover:bg-red-950/30 dark:hover:text-red-300"
                >
                  Clear cart
                </button>
              </div>

              <ul className="space-y-4">
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={() => increaseQuantity(item.id)}
                    onDecrease={() => decreaseQuantity(item.id)}
                    onRemove={() => removeFromCart(item.id)}
                  />
                ))}
              </ul>

              {/* Back to products */}
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <span aria-hidden="true">←</span>
                Continue shopping
              </Link>
            </div>

            {/* Summary */}
            <CartSummary subtotal={subtotal} />
          </div>
        ) : (
          /* Empty Cart */
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-neutral-700 dark:bg-neutral-900">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm dark:bg-neutral-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-7 w-7 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-1 5h12M9 21h.01M18 21h.01"
                />
              </svg>
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-50">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              Looks like you haven't added anything to your cart yet. Explore
              our products and find something you love.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartPage;
