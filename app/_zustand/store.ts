"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ProductInCart = {
  id: string;
  title: string;
  price: number;
  image: string;
  amount: number;
};

type State = {
  products: ProductInCart[];
  allQuantity: number;
  total: number;
};

type Actions = {
  addToCart: (newProduct: ProductInCart) => void;
  removeFromCart: (id: string) => void;
  updateCartAmount: (id: string, quantity: number) => void;
  calculateTotals: () => void;
  clearCart: () => void;
};

const getTotals = (products: ProductInCart[]) => ({
  allQuantity: products.reduce((sum, item) => sum + item.amount, 0),
  total: products.reduce((sum, item) => sum + item.amount * item.price, 0),
});

export const useProductStore = create<State & Actions>()(
  persist(
    (set) => ({
      products: [],
      allQuantity: 0,
      total: 0,
      addToCart: (newProduct) =>
        set((state) => {
          const existing = state.products.find((item) => item.id === newProduct.id);
          const products = existing
            ? state.products.map((item) =>
                item.id === newProduct.id
                  ? { ...item, amount: item.amount + Math.max(1, newProduct.amount) }
                  : item
              )
            : [...state.products, { ...newProduct, amount: Math.max(1, newProduct.amount) }];
          return { products, ...getTotals(products) };
        }),
      removeFromCart: (id) =>
        set((state) => {
          const products = state.products.filter((item) => item.id !== id);
          return { products, ...getTotals(products) };
        }),
      updateCartAmount: (id, quantity) =>
        set((state) => {
          const products = quantity <= 0
            ? state.products.filter((item) => item.id !== id)
            : state.products.map((item) =>
                item.id === id ? { ...item, amount: Math.floor(quantity) } : item
              );
          return { products, ...getTotals(products) };
        }),
      calculateTotals: () =>
        set((state) => ({ ...getTotals(state.products) })),
      clearCart: () => set({ products: [], allQuantity: 0, total: 0 }),
    }),
    {
      name: "products-storage",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        products: state.products,
        ...getTotals(state.products),
      }),
    }
  )
);
