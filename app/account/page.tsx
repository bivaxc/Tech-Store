"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { FiPackage, FiHeart, FiShoppingBag, FiLogOut, FiArrowRight, FiUser, FiShield } from "react-icons/fi";

type Order = {
  id: string;
  dateTime: string | null;
  status: string;
  total: number;
  products: { id: string; title: string; slug: string; quantity: number; price: number; mainImage: string }[];
};

const money = (value: number) => new Intl.NumberFormat("en-UG", {
  style: "currency", currency: "UGX", maximumFractionDigits: 0,
}).format(value);

export default function AccountPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status !== "authenticated") return;
    let active = true;
    fetch("/api/account/orders", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load your orders.");
        return response.json();
      })
      .then((data) => { if (active) setOrders(data); })
      .catch(() => { if (active) setError("Your order history could not be loaded. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [status]);

  if (status === "loading") return <main className="mx-auto max-w-6xl px-5 py-20 text-center text-slate-500">Loading your account…</main>;

  if (status !== "authenticated") {
    return (
      <main className="mx-auto max-w-6xl px-5 py-20">
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-slate-900"><FiUser size={25} /></div>
          <h1 className="text-3xl font-black tracking-tight text-slate-950">Your TECH STORE account</h1>
          <p className="mt-3 text-slate-600">Sign in to view your orders, saved products and account details.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login?callbackUrl=/account" className="rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-600">Sign in</Link>
            <Link href="/register" className="rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-slate-950">Create account</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-[#f4faf6]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-700">Customer space</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">My account</h1>
            <p className="mt-2 text-slate-600">Manage your shopping and keep track of your orders.</p>
          </div>
          <button onClick={() => signOut({ callbackUrl: "/" })} className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:border-red-200 hover:text-emerald-700 sm:self-auto"><FiLogOut /> Sign out</button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.5fr]">
          <aside className="space-y-5">
            <section className="rounded-3xl bg-emerald-600 p-6 text-white shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-slate-950"><FiUser size={22} /></div>
              <p className="mt-5 text-sm text-slate-400">Signed in as</p>
              <p className="mt-1 break-all text-lg font-bold">{session.user?.email}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-400"><FiShield /> Secure customer account</div>
            </section>
            <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <Link href="/shop" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 font-semibold text-slate-800 hover:border-emerald-300"><span className="flex items-center gap-3"><FiShoppingBag /> Continue shopping</span><FiArrowRight /></Link>
              <Link href="/wishlist" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 font-semibold text-slate-800 hover:border-emerald-300"><span className="flex items-center gap-3"><FiHeart /> Saved products</span><FiArrowRight /></Link>
            </section>
          </aside>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div><h2 className="text-xl font-black text-slate-950">Order history</h2><p className="mt-1 text-sm text-slate-500">Your latest orders placed with this email.</p></div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-slate-800">{orders.length} orders</span>
            </div>
            {loading ? <p className="py-10 text-center text-sm text-slate-500">Loading orders…</p> :
              error ? <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p> :
              orders.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 px-5 py-12 text-center">
                  <FiPackage className="mx-auto text-3xl text-slate-300" />
                  <h3 className="mt-3 font-bold text-slate-900">No orders yet</h3>
                  <p className="mt-1 text-sm text-slate-500">When you place an order, it will appear here.</p>
                  <Link href="/shop" className="mt-5 inline-flex rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600">Explore products</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <article key={order.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Order reference</p><p className="mt-1 font-bold text-slate-900">{order.id.slice(0, 8).toUpperCase()}</p></div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold capitalize text-slate-700">{order.status || "Received"}</span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">{order.dateTime ? new Date(order.dateTime).toLocaleDateString() : "Date unavailable"}</p>
                      <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                        {order.products.map((product) => <div key={product.id} className="flex justify-between gap-3 text-sm"><span className="text-slate-600">{product.title} × {product.quantity}</span><span className="shrink-0 font-semibold text-slate-900">{money(product.price * product.quantity)}</span></div>)}
                      </div>
                      <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 font-black text-slate-950"><span>Total</span><span>{money(order.total)}</span></div>
                    </article>
                  ))}
                </div>
              )
            }
          </section>
        </div>
      </div>
    </main>
  );
}
