import { useFormContext } from "react-hook-form";

function PaymentForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Payment
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Enter your payment details.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {/* Card Number */}
        <div>
          <label
            htmlFor="cardNumber"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Card Number
          </label>

          <input
            {...register("cardNumber")}
            id="cardNumber"
            name="cardNumber"
            type="text"
            inputMode="numeric"
            placeholder="1234"
            maxLength="16"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
          />
          {errors.cardNumber && (
            <p className="mt-1 text-red-600 text-sm">
              {errors.cardNumber.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Expiry */}
          <div>
            <label
              htmlFor="expiry"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Expiry Date
            </label>

            <input
              {...register("expiry")}
              id="expiry"
              name="expiry"
              type="text"
              placeholder="MM/YY"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />

            {errors.expiry && (
              <p className="mt-1 text-red-600 text-sm">
                {errors.expiry.message}
              </p>
            )}
          </div>
          {/* CVV */}
          <div>
            <label
              htmlFor="cvv"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              CVV
            </label>

            <input
              {...register("cvv")}
              id="cvv"
              name="cvv"
              type="password"
              inputMode="numeric"
              placeholder="123"
              className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
            />
            {errors.cvv && (
              <p className="mt-1 text-red-600 text-sm">{errors.cvv.message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentForm;
