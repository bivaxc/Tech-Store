"use client";

import { useState } from "react";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import { formatUGX } from "@/lib/utils";
import toast from "react-hot-toast";

type StoreProduct = { id: string; title: string; price: number; mainImage?: string; slug: string; inStock: number };

export default function HomeProductCard({ product }: { product: StoreProduct }) {
  const addToCart = useProductStore((state) => state.addToCart);
  const [added, setAdded] = useState(false);
  const add = () => {
    if (!product.id || product.inStock <= 0) { toast.error("Currently unavailable"); return; }
    addToCart({ id: product.id, title: product.title, price: product.price, image: product.mainImage || "/product_placeholder.jpg", amount: 1 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 650);
    toast.success("Added to cart");
  };
  return (
    <article className="w-[148px] shrink-0 overflow-hidden rounded-[18px] border border-[#eeeeef] bg-white">
      <div className="relative h-[132px] bg-[#f8f8f8] p-3">
        <Link href={`/product/${product.slug}`} className="flex h-full w-full items-center justify-center">
          <img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title} loading="lazy" className="h-full w-full object-contain" />
        </Link>
        <button type="button" onClick={add} disabled={product.inStock <= 0} aria-label={`Add ${product.title} to cart`} className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#282828] text-white shadow-md transition ${added ? "scale-110 bg-[#f68b1e]" : "hover:bg-[#f68b1e]"} disabled:bg-gray-300`}><FiPlus className="h-4 w-4" /></button>
      </div>
      <div className="p-3">
        <p className="line-clamp-2 min-h-8 text-[11px] leading-4 text-[#555]">{product.title}</p>
        <p className="mt-1 text-[13px] font-extrabold text-[#282828]">{formatUGX(product.price)}</p>
      </div>
    </article>
  );
}
