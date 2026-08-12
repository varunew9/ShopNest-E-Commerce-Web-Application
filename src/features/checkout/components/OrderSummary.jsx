import { Link } from "react-router";

function OrderSummary({ cartItems, subtotal, shipping, total }) {
  return (
    <aside className="lg:sticky lg:top-24">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Order Summary
        </h2>

        {/* Products */}
        <div className="mt-6 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 border-b border-slate-200 pb-4 dark:border-neutral-800"
            >
              {/* Image */}
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-50 p-2 dark:bg-neutral-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product */}
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-sm font-medium text-slate-900 dark:text-slate-50">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Qty: {item.quantity}
                </p>
              </div>

              {/* Price */}
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Shipping</span>

            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>

          <div className="border-t border-slate-200 pt-3 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900 dark:text-slate-50">
                Total
              </span>

              <span className="text-xl font-bold text-slate-900 dark:text-slate-50">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Place Order */}
        <button
          type="submit"
          form="checkout-form"
          className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Place Order
        </button>

        {/* Back to Cart */}
        <Link
          to="/cart"
          className="mt-4 flex items-center justify-center text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          ← Back to Cart
        </Link>
      </div>
    </aside>
  );
}

export default OrderSummary;
