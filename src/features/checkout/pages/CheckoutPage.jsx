import { Link, useNavigate } from "react-router";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import useCartStore from "../../../store/cartStore";

import CheckoutForm from "../components/CheckoutForm";
import ShippingForm from "../components/ShippingForm";
import PaymentForm from "../components/PaymentForm";
import OrderSummary from "../components/OrderSummary";

import { checkoutSchema } from "../schemas/checkoutSchema";
import useOrderStore from "../../../store/useOrderStore";

const defaultFormValues = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

function CheckoutPage() {
  const navigate = useNavigate();

  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);

  const cartItems = useCartStore((state) => state.cartItems);

  const methods = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: defaultFormValues,
  });

  const onSubmit = (data) => {
    console.log("FORM SUBMITTED");
    console.log(data);
    const order = {
      id: crypto.randomUUID(),
      customer: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
      },
      shippingAddress: {
        address: data.address,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
      },
      payment: {
        last4: data.cardNumber.slice(-4),
        expiry: data.expiry,
        // cvv: data.cvv, // In real Project we should not save cvv
      },
      items: cartItems,
      subtotal,
      shipping,
      total,

      status: "confirmed",

      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    clearCart();
    navigate("/order-success");
  };

  const onInvalid = (errors) => {
    console.log("FORM INVALID");
    console.log(errors);
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 5.99;

  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-neutral-950">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm dark:bg-neutral-900">
            <span className="text-2xl">🛒</span>
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900 dark:text-slate-50">
            Your cart is empty
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
            You need to add some products to your cart before proceeding to
            checkout.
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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Checkout
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Complete your order
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
            Enter your information and review your order before placing it.
          </p>
        </div>

        {/* Checkout */}
        <FormProvider {...methods}>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
            {/* Checkout Form */}
            <form
              id="checkout-form"
              onSubmit={methods.handleSubmit(onSubmit, onInvalid)}
              className="space-y-6"
            >
              <CheckoutForm />
              <ShippingForm />
              <PaymentForm />
            </form>

            {/* Order Summary */}
            <OrderSummary
              cartItems={cartItems}
              subtotal={subtotal}
              shipping={shipping}
              total={total}
            />
          </div>
        </FormProvider>
      </div>
    </section>
  );
}

export default CheckoutPage;
