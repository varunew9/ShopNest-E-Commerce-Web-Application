# 🛍️ ShopNest

A modern e-commerce web application built with **React**, **React Router**, **Vite**, **Tailwind CSS**, **Zustand**, and **React Hook Form**.

ShopNest provides a complete shopping experience including product browsing, product details, search, cart management, checkout, order confirmation, dark mode, responsive navigation, and client-side state management.

🔗 **Live Demo:**  
https://varunverma-shopnest.netlify.app/

---

## ✨ Features

- 🛍️ Product listing
- 🔎 Product search
- 📦 Product detail pages
- 🛒 Shopping cart
- ➕ Add/remove products from cart
- 🔢 Update product quantities
- 💳 Checkout flow
- 🧾 Order summary
- ✅ Order success page
- 🌙 Dark / Light mode
- 📱 Fully responsive design
- 🧭 Client-side routing
- ⚡ Lazy-loaded pages
- 🗃️ Zustand state management
- 📝 Form validation with React Hook Form and Zod
- 🎨 Tailwind CSS styling
- 🚨 Error and Not Found pages
- 📦 Production-ready Vite build

---

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Vite
- Tailwind CSS
- Zustand

### Forms & Validation

- React Hook Form
- Zod
- @hookform/resolvers

### API & Utilities

- Axios

### Development Tools

- ESLint
- Vite React Plugin
- Tailwind CSS Vite Plugin

---

## 📁 Project Structure

```text
shopnest/
│
├── public/
│   ├── icons.svg
│   └── favicon.svg
│
├── src/
│   │
│   ├── api/
│   │   └── productsApi.js
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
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
│   │   │
│   │   ├── products/
│   │   │   ├── components/
│   │   │   │   └── ProductGrid.jsx
│   │   │   └── pages/
│   │   │       ├── ProductsPage.jsx
│   │   │       └── ProductDetailPage.jsx
│   │   │
│   │   ├── search/
│   │   │   └── pages/
│   │   │       └── SearchPage.jsx
│   │   │
│   │   ├── cart/
│   │   │   ├── components/
│   │   │   │   ├── CartItem.jsx
│   │   │   │   └── CartSummary.jsx
│   │   │   └── pages/
│   │   │       └── CartPage.jsx
│   │   │
│   │   └── checkout/
│   │       ├── components/
│   │       │   ├── CheckoutForm.jsx
│   │       │   ├── OrderSummary.jsx
│   │       │   ├── PaymentForm.jsx
│   │       │   └── ShippingForm.jsx
│   │       ├── pages/
│   │       │   ├── CheckoutPage.jsx
│   │       │   └── OrderSuccessPage.jsx
│   │       └── schemas/
│   │           └── checkoutSchema.js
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
│   └── router.client.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── react-router.config.ts
└── README.md
```



<img width="1794" height="1826" alt="shopnest_product" src="https://github.com/user-attachments/assets/be0fe5b0-b27f-4575-97e8-e81585a11e18" />
<img width="3008" height="1896" alt="shopnest_order-success" src="https://github.com/user-attachments/assets/efae5ef3-f894-4ee4-886d-781d6c236a0e" />
<img width="3008" height="2110" alt="shopnest_detailPage" src="https://github.com/user-attachments/assets/dd09cded-c265-41e4-8a24-21da3e52d95e" />
<img width="3008" height="3082" alt="shopnest_checkout" src="https://github.com/user-attachments/assets/35f93f73-332f-435d-ad25-3957f81aa910" />
<img width="3008" height="2100" alt="shopnest_cart" src="https://github.com/user-attachments/assets/c9c01af4-bbd8-4e4c-aed9-5c502c642791" />
