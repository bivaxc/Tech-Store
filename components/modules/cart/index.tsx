"use client";
import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";
import Link from "next/link";
import { FiArrowLeft, FiShield, FiTrash2, FiShoppingBag, FiTruck } from "react-icons/fi";
import QuantityInputCart from "@/components/QuantityInputCart";
import { sanitize } from "@/lib/sanitize";
import { formatUGX } from "@/lib/utils";

const SHIPPING_FEE = 10000;
export const CartModule = () => {
  const products = useProductStore((state) => state.products);
  const subtotal = useProductStore((state) => state.total);
  const removeFromCart = useProductStore((state) => state.removeFromCart);
  const shipping = products.length ? SHIPPING_FEE : 0;
  const grandTotal = subtotal + shipping;
  const itemCount = products.reduce((sum, product) => sum + product.amount, 0);
  const remove = (id: string) => { removeFromCart(id); toast.success("Item removed"); };

  if (!products.length) return (
    <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><FiShoppingBag className="h-7 w-7" /></div>
      <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">Your cart is waiting</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Explore the store and find the right components for your next build.</p>
      <Link href="/shop" className="mt-7 inline-flex rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800">Explore products</Link>
    </div>
  );

  return (
    <div className="mt-7 grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section>
        <div className="mb-4 flex items-center justify-between"><p className="text-sm text-slate-500">{itemCount} {itemCount === 1 ? "item" : "items"} in your cart</p><Link href="/shop" className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700"><FiArrowLeft /> Continue shopping</Link></div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {products.map((product, index) => (
            <article key={product.id} className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5 ${index ? "border-t border-slate-100" : ""}`}>
              <div className="relative flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f7faf8] sm:w-28">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={product.image ? ((product.image.startsWith("https://") || product.image.startsWith("http://")) || product.image.startsWith("/") ? product.image : `/${product.image}`) : "/product_placeholder.jpg"} alt={sanitize(product.title)} className="h-full w-full object-contain p-3" loading="lazy" /></div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0"><h3 className="line-clamp-2 text-sm font-bold leading-5 text-slate-900 sm:text-base">{sanitize(product.title)}</h3><p className="mt-1.5 text-xs text-slate-500">{formatUGX(product.price)} <span className="text-slate-400">per item</span></p><button type="button" onClick={() => remove(product.id)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-rose-600"><FiTrash2 /> Remove</button></div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end"><QuantityInputCart product={product} /><p className="min-w-28 text-right text-base font-extrabold text-slate-900">{formatUGX(product.price * product.amount)}</p></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <aside className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">Order summary</h2><p className="mt-1 text-xs text-slate-500">Your order at a glance</p>
        <dl className="mt-6 space-y-4 text-sm"><div className="flex justify-between gap-3"><dt className="text-slate-500">Subtotal</dt><dd className="font-semibold text-slate-900">{formatUGX(subtotal)}</dd></div><div className="flex justify-between gap-3"><dt className="text-slate-500">Standard shipping</dt><dd className="font-semibold text-slate-900">{formatUGX(shipping)}</dd></div><div className="border-t border-dashed border-slate-200 pt-4"><div className="flex justify-between gap-3"><dt className="font-bold text-slate-900">Total</dt><dd className="text-xl font-black text-emerald-800">{formatUGX(grandTotal)}</dd></div></div></dl>
        <div className="mt-5 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-900"><div className="flex items-center gap-2 font-semibold"><FiTruck /> Standard delivery</div><p className="mt-1 text-emerald-800">Flat UGX 10,000 per order.</p></div>
        <Link href="/checkout" className="mt-5 block rounded-xl bg-emerald-700 px-4 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800">Proceed to checkout</Link><p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400"><FiShield /> Secure checkout</p>
      </aside>
    </div>
  );
};
