"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type State = {
  wishlist: ProductInWishlist[];
  wishQuantity: number;
};

export type Actions = {
  addToWishlist: (product: ProductInWishlist) => void;
  removeFromWishlist: (id: string) => void;
  setWishlist: (wishlist: ProductInWishlist[]) => void;
};

export const useWishlistStore = create<State & Actions>()(
  persist(
    (set) => ({
      wishlist: [],
      wishQuantity: 0,
      addToWishlist: (product) => set((state) => {
        if (state.wishlist.some((item) => item.id === product.id)) return state;
        const wishlist = [...state.wishlist, product];
        return { wishlist, wishQuantity: wishlist.length };
      }),
      removeFromWishlist: (id) => set((state) => {
        const wishlist = state.wishlist.filter((item) => item.id !== id);
        return { wishlist, wishQuantity: wishlist.length };
      }),
      setWishlist: (wishlist) => set({ wishlist, wishQuantity: wishlist.length }),
    }),
    {
      name: "tech-store-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ wishlist: state.wishlist, wishQuantity: state.wishQuantity }),
    }
  )
);
