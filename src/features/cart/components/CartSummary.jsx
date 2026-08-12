import { Link } from "react-router";

function CartSummary({ subtotal = 0 }) {
  const shipping = 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Your order
        </p>

        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
          Order Summary
        </h2>
      </div>

      {/* Price Details */}
      <ul className="mt-6 space-y-4 text-sm">
        <li className="flex items-center justify-between gap-4">
          <span className="text-slate-600 dark:text-slate-400">Subtotal</span>

          <span className="font-semibold text-slate-900 dark:text-slate-50">
            ${subtotal.toFixed(2)}
          </span>
        </li>

        <li className="flex items-center justify-between gap-4">
          <span className="text-slate-600 dark:text-slate-400">Shipping</span>

          <span className="font-semibold text-green-600 dark:text-green-400">
            Free
          </span>
        </li>

        <li className="flex items-center justify-between gap-4">
          <span className="text-slate-600 dark:text-slate-400">
            Estimated tax
          </span>

          <span className="font-semibold text-slate-900 dark:text-slate-50">
            ${tax.toFixed(2)}
          </span>
        </li>
      </ul>

      <hr className="my-6 border-slate-200 dark:border-neutral-800" />

      {/* Total */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Total
          </p>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Including estimated tax
          </p>
        </div>

        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          ${total.toFixed(2)}
        </p>
      </div>

      {/* Checkout */}
      <Link
        to={"/checkout"}
        type="button"
        className="mt-6 block text-center w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        Proceed to Checkout
      </Link>

      <Link
        to="/products"
        className="mt-3 block rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:bg-blue-950/30"
      >
        Continue Shopping
      </Link>

      {/* Trust Message */}
      <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-neutral-800">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          Secure checkout
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
          Your payment information is protected with secure encryption.
        </p>
      </div>
    </aside>
  );
}

export default CartSummary;
