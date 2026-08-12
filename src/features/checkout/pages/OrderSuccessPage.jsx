import { Link } from "react-router";
import useOrderStore from "../../../store/useOrderStore";

function OrderSuccessPage() {
  const lastOrder = useOrderStore((state) => state.lastOrder);

  if (!lastOrder) {
    return (
      <section className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-neutral-950">
        <div className="mx-auto max-w-2xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            No order found
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            We couldn't find your recent order.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-neutral-950">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
          <span className="text-4xl text-green-600 dark:text-green-400">✓</span>
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">
          Order Confirmed
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Thank you for your order!
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
          Your order has been successfully placed. We'll prepare your items and
          get them ready for delivery.
        </p>

        {/* Order Card */}
        <div className="mt-8 w-full rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Order Number
            </span>

            <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              {lastOrder.id}
            </span>
          </div>

          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Status
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
                {lastOrder.status}
              </span>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Payment
              </span>

              <span className="text-sm font-medium text-slate-900 dark:text-slate-50">
                Card ending in {lastOrder.payment.last4}
              </span>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Total
              </span>

              <span className="text-lg font-bold text-slate-900 dark:text-slate-50">
                ${lastOrder.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/products"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-slate-300 dark:hover:bg-neutral-800"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccessPage;
