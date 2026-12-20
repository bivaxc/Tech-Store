"use client";

import Link from "next/link";
import { FiArrowLeft, FiHeart, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import { useProductStore } from "@/app/_zustand/store";
import { formatUGX } from "@/lib/utils";

const imageSrc = (value: string | null | undefined) => {
  if (!value) return "/product_placeholder.jpg";
  return /^https?:\/\//i.test(value) || value.startsWith("/") ? value : `/${value}`;
};

export default function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.wishlist);
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist);
  const addToCart = useProductStore((state) => state.addToCart);

  const moveToCart = (product: ProductInWishlist) => {
    addToCart({ id: product.id, title: product.title, price: product.price, image: product.image, amount: 1 });
    removeFromWishlist(product.id);
    toast.success("Moved to cart");
  };

  return (
    <main className="min-h-[65vh] bg-[#f7faf8]">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/shop" className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-700"><FiArrowLeft /> Continue shopping</Link>
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><FiHeart className="h-6 w-6" /></span>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Saved for later</p><h1 className="text-3xl font-extrabold tracking-tight text-slate-950">My wishlist</h1></div>
        </div>

        {wishlist.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <FiHeart className="mx-auto h-9 w-9 text-emerald-700" />
            <h2 className="mt-5 text-2xl font-bold text-slate-900">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-slate-500">Save products you like and come back to them anytime.</p>
            <Link href="/shop" className="mt-7 inline-flex rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800">Explore products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <Link href={`/product/${product.slug}`} className="flex h-48 items-center justify-center bg-slate-50 p-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imageSrc(product.image)} alt={product.title} className="h-full w-full object-contain" loading="lazy" />
                </Link>
                <div className="p-4">
                  <Link href={`/product/${product.slug}`} className="line-clamp-2 font-bold text-slate-900 hover:text-emerald-700">{product.title}</Link>
                  <p className="mt-2 text-lg font-extrabold text-slate-950">{formatUGX(product.price)}</p>
                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                    <button type="button" onClick={() => moveToCart(product)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-3 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"><FiShoppingBag /> Add to cart</button>
                    <button type="button" onClick={() => { removeFromWishlist(product.id); toast.success("Removed from wishlist"); }} aria-label="Remove from wishlist" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:border-rose-200 hover:text-rose-600"><FiTrash2 /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
