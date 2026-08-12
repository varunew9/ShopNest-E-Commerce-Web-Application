import { create } from "zustand";
import productApi from "../api/productsApi";

const useProductStore = create((set) => ({
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const products = await productApi.getProducts();

      set({
        products,
        isLoading: false,
      });

      return products;
    } catch (error) {
      set({
        error: error.message || "Unable to load products.",
        isLoading: false,
      });

      return null;
    }
  },

  fetchProductById: async (id) => {
    // Clear old product immediately.
    set({
      selectedProduct: null,
      isLoading: true,
      error: null,
    });

    try {
      const product = await productApi.getProductsById(id);

      set({
        selectedProduct: product,
        isLoading: false,
      });

      return product;
    } catch (error) {
      set({
        selectedProduct: null,
        error: error.message || "Unable to load product.",
        isLoading: false,
      });

      return null;
    }
  },

  clearSelectedProduct: () => {
    set({
      selectedProduct: null,
      error: null,
      isLoading: false,
    });
  },
}));

export default useProductStore;
