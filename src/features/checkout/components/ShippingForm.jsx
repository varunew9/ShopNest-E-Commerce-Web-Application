import { useFormContext } from "react-hook-form";

function ShippingForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Shipping Address
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Where should we deliver your order?
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {/* Address */}
        <div>
          <label
            htmlFor="address"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Address
          </label>

          <input
            autoComplete="on"
            {...register("address")}
            id="address"
            name="address"
            type="text"
            placeholder="123 Main Street"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">
              {errors.address.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* City */}
          <div>
            <label
              htmlFor="city"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              City
            </label>

            <input
              autoComplete="on"
              {...register("city")}
              id="city"
              name="city"
              type="text"
              placeholder="XXXX"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label
              htmlFor="state"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              State
            </label>

            <input
              autoComplete="on"
              {...register("state")}
              id="state"
              name="state"
              type="text"
              placeholder="XXXX"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-600">
                {errors.state.message}
              </p>
            )}
          </div>

          {/* Postal Code */}
          <div>
            <label
              htmlFor="postalCode"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Postal Code
            </label>

            <input
              autoComplete="on"
              {...register("postalCode")}
              id="postalCode"
              name="postalCode"
              type="text"
              placeholder="123456"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />
            {errors.postalCode && (
              <p className="mt-1 text-sm text-red-600">
                {errors.postalCode.message}
              </p>
            )}
          </div>

          {/* Country */}
          <div>
            <label
              htmlFor="country"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Country
            </label>

            <input
              autoComplete="on"
              {...register("country")}
              id="country"
              name="country"
              type="text"
              placeholder="XXXXX"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />
            {errors.country && (
              <p className="mt-1 text-sm text-red-600">
                {errors.country.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShippingForm;
