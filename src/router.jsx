import ProductsPage from "./features/products/pages/ProductsPage";
import ProductDetailPage from "./features/products/pages/ProductDetailPage";
import SearchPage from "./features/search/pages/SearchPage";
import CartPage from "./features/cart/pages/CartPage";
import CheckoutPage from "./features/checkout/pages/CheckoutPage";
import OrderSuccessPage from "./features/checkout/pages/OrderSuccessPage";

import RootLayout from "./components/layout/RootLayout";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorPage from "./pages/ErrorPage";

export const routes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,

    children: [
      // ----------------------------------------
      // HOME
      // ----------------------------------------

      {
        index: true,
        element: <ProductsPage />,
      },

      // ----------------------------------------
      // PRODUCTS
      // ----------------------------------------

      {
        path: "products",
        element: <ProductsPage />,
      },

      // ----------------------------------------
      // PRODUCT DETAIL
      // ----------------------------------------

      {
        path: "products/:id",
        element: <ProductDetailPage />,
      },

      // ----------------------------------------
      // SEARCH
      // ----------------------------------------

      {
        path: "search",
        element: <SearchPage />,
      },

      // ----------------------------------------
      // CART
      // ----------------------------------------

      {
        path: "cart",
        element: <CartPage />,
      },

      // ----------------------------------------
      // CHECKOUT
      // ----------------------------------------

      {
        path: "checkout",
        element: <CheckoutPage />,
      },

      // ----------------------------------------
      // ORDER SUCCESS
      // ----------------------------------------

      {
        path: "order-success",
        element: <OrderSuccessPage />,
      },

      // ----------------------------------------
      // 404
      // ----------------------------------------

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];