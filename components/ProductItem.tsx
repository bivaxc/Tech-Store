"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";
import { sanitize } from "@/lib/sanitize";
import { formatUGX } from "@/lib/utils";
import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";

const ProductItem = ({ product }: { product: Product; color: string }) => {
  const addToCart = useProductStore((state) => state.addToCart);

  const handleAddToCart = () => {
    if (!product?.id || product.inStock <= 0) {
      toast.error("This product is currently unavailable");
      return;
    }
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.mainImage,
      amount: 1,
    });
    toast.success("Added to cart");
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10">
      <Link href={`/product/${product.slug}`} className="relative flex h-44 items-center justify-center overflow-hidden bg-slate-50 p-4 sm:h-60">
        <Image
          src={product.mainImage ? `/${product.mainImage}` : "/product_placeholder.jpg"}
          width={500}
          height={500}
          sizes="(max-width: 640px) 50vw, 25vw"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          alt={sanitize(product?.title) || "Product image"}
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow-sm"><FiArrowUpRight /></span>
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-800 transition hover:text-emerald-700 sm:text-base">
          {sanitize(product.title)}
        </Link>
        <p className="mt-3 text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">{formatUGX(product.price)}</p>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.inStock <= 0}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:text-sm"
        >
          <FiShoppingBag /> {product.inStock > 0 ? "Add to cart" : "Out of stock"}
        </button>
        <Link href={`/product/${product.slug}#reviews`} className="mt-2 text-center text-[11px] font-semibold text-slate-500 transition hover:text-emerald-700">Read reviews / Review this product</Link>
      </div>
    </article>
  );
};

export default ProductItem;
