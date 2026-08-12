import { useFormContext } from "react-hook-form";

function CheckoutForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Customer Information
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          We'll use this information to process your order.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Full Name
          </label>

          <input
            autoComplete="on"
            id="fullName"
            name="fullName"
            type="text"
            placeholder="John Doe"
            {...register("fullName")}
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Email Address
          </label>

          <input
            autoComplete="on"
            id="email"
            name="email"
            type="email"
            {...register("email")}
            placeholder="john@example.com"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="sm:col-span-2">
          <label
            htmlFor="phone"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Phone Number
          </label>

          <input
            autoComplete="on"
            id="phone"
            name="phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-950"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutForm;
