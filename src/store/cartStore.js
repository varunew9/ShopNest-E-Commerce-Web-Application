import { create } from "zustand";
import { persist } from "zustand/middleware";
import useNotificationStore from "./notificationStore";

const useCartStore = create(
  persist(
    (set) => ({
      // -------------------------
      // State
      // -------------------------

      cartItems: [],

      // -------------------------
      // Actions
      // -------------------------

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.id === product.id
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                    }
                  : item
              ),
            };
          }

          return {
            cartItems: [
              ...state.cartItems,
              {
                ...product,
                quantity,
              },
            ],
          };
        });

        useNotificationStore
          .getState()
          .showNotification("Product added to cart");
      },

      // -------------------------
      // Remove Item
      // -------------------------

      removeFromCart: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== productId),
        }));

        useNotificationStore
          .getState()
          .showNotification("Product removed from cart");
      },

      // -------------------------
      // Increase Quantity
      // -------------------------

      increaseQuantity: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === productId
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        }));

        useNotificationStore.getState().showNotification("Cart updated");
      },

      // -------------------------
      // Decrease Quantity
      // -------------------------

      decreaseQuantity: (productId) => {
        set((state) => ({
          cartItems: state.cartItems
            .map((item) =>
              item.id === productId
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        }));

        useNotificationStore.getState().showNotification("Cart updated");
      },

      // -------------------------
      // Clear Cart
      // -------------------------

      clearCart: () => {
        set({
          cartItems: [],
        });

        useNotificationStore.getState().showNotification("Cart cleared");
      },
    }),
    {
      name: "ecommerce-cart",
    }
  )
);

export default useCartStore;
