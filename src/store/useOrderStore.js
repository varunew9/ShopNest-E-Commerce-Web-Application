import { create } from "zustand";
import { persist } from "zustand/middleware";

const useOrderStore = create(
  persist(
    (set) => ({
      orders: [],
      lastOrder: null,

      addOrder: (order) => {
        set((state) => ({
          orders: [...state.orders, order],
          lastOrder: order,
        }));
      },

      clearOrders: () => {
        set({
          orders: [],
          lastOrder: null,
        });
      },
    }),
    {
      name: "ecommerce-orders",
    }
  )
);

export default useOrderStore;
