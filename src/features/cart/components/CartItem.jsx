function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  // if (cartItems.length === 0) {
  //   return <p>No Items</p>;
  // }

  return (
    <li className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:p-5 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Product Image */}
      <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-36 sm:w-32 dark:bg-neutral-800">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain p-3"
        />
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-col justify-between gap-3 sm:flex-row">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-base font-semibold text-slate-900 dark:text-slate-50">
              {item.title}
            </h3>

            <p className="mt-1 text-sm capitalize text-slate-500 dark:text-slate-400">
              {item.category}
            </p>
          </div>

          <p className="shrink-0 text-lg font-bold text-slate-900 dark:text-slate-50">
            ${item.price.toFixed(2)}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
          {/* Quantity */}
          <div className="flex items-center rounded-lg border border-slate-300 dark:border-neutral-700">
            <button
              type="button"
              onClick={onDecrease}
              aria-label={`Decrease quantity of ${item.title}`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-l-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              −
            </button>

            <span className="flex h-9 min-w-10 items-center justify-center border-x border-slate-300 px-2 text-sm font-semibold text-slate-900 dark:border-neutral-700 dark:text-slate-50">
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={onIncrease}
              aria-label={`Increase quantity of ${item.title}`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-r-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              +
            </button>
          </div>

          {/* Remove */}
          <button
            type="button"
            onClick={onRemove}
            className="cursor-pointer text-sm font-medium text-red-600 transition-colors hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:text-red-400 dark:hover:text-red-300"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
