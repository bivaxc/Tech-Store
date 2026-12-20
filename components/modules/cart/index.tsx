"use client";

import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiTrash2, FiShoppingBag } from "react-icons/fi";
import QuantityInputCart from "@/components/QuantityInputCart";
import { sanitize } from "@/lib/sanitize";
import { formatUGX } from "@/lib/utils";

const SHIPPING_FEE = 10000;

export const CartModule = () => {
  const products = useProductStore((state) => state.products);
  const subtotal = useProductStore((state) => state.total);
  const removeFromCart = useProductStore((state) => state.removeFromCart);
  const shipping = products.length > 0 ? SHIPPING_FEE : 0;
  const grandTotal = subtotal + shipping;

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
    toast.success("Product removed from cart");
  };

  if (products.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-6 py-14 text-center">
        <FiShoppingBag className="mx-auto h-10 w-10 text-emerald-700" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-sm text-slate-500">Add a few useful things to your next project.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-4">
          {products.map((product) => (
            <li key={product.id} className="flex gap-4 py-5 sm:gap-6">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-50 sm:h-32 sm:w-32">
                <Image
                  fill
                  sizes="128px"
                  src={product.image ? `/${product.image}` : "/product_placeholder.jpg"}
                  alt={sanitize(product.title)}
                  className="object-contain p-2"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-sm font-bold text-slate-900 sm:text-base">{sanitize(product.title)}</h3>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">{formatUGX(product.price)} each</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><FiCheckCircle className="text-emerald-600" /> In cart</p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <QuantityInputCart product={product} />
                  <p className="text-sm font-extrabold text-slate-900">{formatUGX(product.price * product.amount)}</p>
                  <button type="button" onClick={() => handleRemoveItem(product.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700">
                    <FiTrash2 /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/shop" className="mt-5 inline-flex text-sm font-semibold text-emerald-700 hover:text-emerald-800">Continue shopping</Link>
      </section>

      <aside className="h-fit rounded-2xl border border-emerald-100 bg-[#f3faf5] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
        <dl className="mt-5 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-slate-600">Subtotal</dt>
            <dd className="font-semibold text-slate-900">{formatUGX(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-slate-600">Standard shipping</dt>
            <dd className="font-semibold text-slate-900">{formatUGX(shipping)}</dd>
          </div>
          <div className="border-t border-emerald-100 pt-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="font-bold text-slate-900">Total</dt>
              <dd className="text-lg font-black text-emerald-800">{formatUGX(grandTotal)}</dd>
            </div>
          </div>
        </dl>
        <p className="mt-3 text-[11px] leading-4 text-slate-500">A fixed UGX 10,000 shipping fee is added once per order.</p>
        <Link href="/checkout" className="mt-6 block rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-emerald-700">Proceed to checkout</Link>
      </aside>
    </div>
  );
};
