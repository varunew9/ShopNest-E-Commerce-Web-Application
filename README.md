# 🛍️ ShopNest

A modern e-commerce web application built with **React**, **Vite**, **React Router**, **Tailwind CSS**, **Zustand**, and **React Hook Form**.

ShopNest is designed as a practice project for building a scalable, feature-based React application architecture.

---

## 🚀 Features

- 🏠 Home page
- 🛍️ Product listing
- 🔎 Product search
- 📦 Product details
- 🛒 Shopping cart
- 💳 Checkout flow
- ✅ Order success page
- 🌙 Dark / Light theme
- 📱 Responsive design
- 🔔 Notifications
- 🗃️ Zustand state management
- 🧾 Form validation with Zod
- ⚡ Vite-powered development and production builds
- 🧭 React Router navigation
- 🎨 Tailwind CSS styling

---

## 🧰 Tech Stack

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| React           | UI library                        |
| Vite            | Build tool and development server |
| React Router    | Application routing               |
| Tailwind CSS    | Styling                           |
| Zustand         | State management                  |
| Axios           | API requests                      |
| React Hook Form | Form management                   |
| Zod             | Schema validation                 |
| JavaScript      | Application development           |
| ESLint          | Code quality                      |

---

## 📁 Project Structure

```text
shopnest/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── api/
│   │   └── productsApi.js
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── RootLayout.jsx
│   │   │
│   │   └── ui/
│   │       ├── Notification.jsx
│   │       └── ProductCard.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── features/
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   └── ProductGrid.jsx
│   │   │   └── pages/
│   │   │       ├── ProductDetailPage.jsx
│   │   │       └── ProductsPage.jsx
│   │   │
│   │   ├── cart/
│   │   │   ├── components/
│   │   │   │   ├── CartItem.jsx
│   │   │   │   └── CartSummary.jsx
│   │   │   └── pages/
│   │   │       └── CartPage.jsx
│   │   │
│   │   ├── checkout/
│   │   │   ├── components/
│   │   │   │   ├── CheckoutForm.jsx
│   │   │   │   ├── OrderSummary.jsx
│   │   │   │   ├── PaymentForm.jsx
│   │   │   │   └── ShippingForm.jsx
│   │   │   │
│   │   │   ├── pages/
│   │   │   │   ├── CheckoutPage.jsx
│   │   │   │   └── OrderSuccessPage.jsx
│   │   │   │
│   │   │   └── schemas/
│   │   │       └── checkoutSchema.js
│   │   │
│   │   └── search/
│   │       └── pages/
│   │           └── SearchPage.jsx
│   │
│   ├── pages/
│   │   ├── ErrorPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── services/
│   │   └── apiError.js
│   │
│   ├── store/
│   │   ├── cartStore.js
│   │   ├── notificationStore.js
│   │   ├── productStore.js
│   │   └── useOrderStore.js
│   │
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── router.jsx
│   └── ...
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```
