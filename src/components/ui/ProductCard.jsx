import { Link } from "react-router";

function ProductCard({ product }) {
  if (!product) {
    return null;
  }

  const { id, title, price, category, image, rating } = product;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
      {/* Product Image */}
      <Link
        to={`/products/${id}`}
        className="relative block overflow-hidden bg-slate-100 dark:bg-neutral-800"
      >
        <div className="flex aspect-square items-center justify-center p-6 sm:p-8">
          <img
            src={image}
            alt={title}
            width="200"
            height="200"
            loading="lazy"
            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105 dark:mix-blend-normal  w-[133px]  h-[133px] lg:w-[200px] lg:h-[200px]"
          />
        </div>

        {/* Category Badge */}
        <span className="absolute left-3 top-3 max-w-[75%] truncate rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold capitalize text-slate-700 shadow-sm backdrop-blur dark:bg-neutral-900/90 dark:text-slate-300">
          {category}
        </span>
      </Link>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1"
            role="img"
            aria-label={`Rated ${rating?.rate ?? 0} out of 5 stars`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-amber-400"
              aria-hidden="true"
            >
              <path d="m12 2.5 2.94 5.95 6.56.95-4.75 4.63 1.12 6.53L12 17.48l-5.87 3.08 1.12-6.53L2.5 9.4l6.56-.95L12 2.5Z" />
            </svg>

            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {rating?.rate ?? 0}
            </span>
          </div>

          <span className="text-xs text-slate-400 dark:text-slate-500">
            ({rating?.count ?? 0})
          </span>
        </div>

        {/* Title */}
        <Link
          to={`/products/${id}`}
          className="mt-3 rounded text-sm font-semibold leading-6 text-slate-900 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base dark:text-slate-50 dark:hover:text-blue-400"
        >
          <span className="line-clamp-2">{title}</span>
        </Link>

        {/* Bottom */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-bold text-slate-900 dark:text-slate-50">
              ${price.toFixed(2)}
            </p>

            {/* View Product */}
            <Link
              to={`/products/${id}`}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-neutral-700 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
