"use client";

import { ProductInCart, useProductStore } from "@/app/_zustand/store";
import React from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const QuantityInputCart = ({ product }: { product: ProductInCart }) => {
  const updateCartAmount = useProductStore((state) => state.updateCartAmount);

  return (
    <div className="inline-flex h-10 items-center overflow-hidden rounded-xl border border-emerald-100 bg-white">
      <button
        type="button"
        aria-label={`Reduce ${product.title} quantity`}
        disabled={product.amount <= 1}
        className="flex h-10 w-10 items-center justify-center text-slate-600 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-30"
        onClick={() => updateCartAmount(product.id, product.amount - 1)}
      >
        <FiMinus />
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-sm font-bold text-slate-900">{product.amount}</span>
      <button
        type="button"
        aria-label={`Increase ${product.title} quantity`}
        className="flex h-10 w-10 items-center justify-center text-slate-600 transition hover:bg-emerald-50"
        onClick={() => updateCartAmount(product.id, product.amount + 1)}
      >
        <FiPlus />
      </button>
    </div>
  );
};

export default QuantityInputCart;
