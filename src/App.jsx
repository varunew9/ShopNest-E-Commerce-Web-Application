import { createBrowserRouter, RouterProvider } from "react-router";

import RootLayout from "./components/layout/RootLayout";

import NotFoundPage from "./pages/NotFoundPage";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import("./features/products/pages/ProductsPage");

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "products",
        lazy: async () => {
          const module = await import("./features/products/pages/ProductsPage");

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "products/:id",
        lazy: async () => {
          const module = await import(
            "./features/products/pages/ProductDetailPage"
          );

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "search",
        lazy: async () => {
          const module = await import("./features/search/pages/SearchPage");

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "cart",
        lazy: async () => {
          const module = await import("./features/cart/pages/CartPage");

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "checkout",
        lazy: async () => {
          const module = await import("./features/checkout/pages/CheckoutPage");

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "order-success",
        lazy: async () => {
          const module = await import(
            "./features/checkout/pages/OrderSuccessPage"
          );

          return {
            Component: module.default,
          };
        },
      },

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

function App() {
  return (
    <RouterProvider router={router} fallbackElement={<div>Loading...</div>} />
  );
}

export default App;
