export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import { Breadcrumb, Products } from "@/components";

const ShopPage = () => (
  <main className="min-h-screen bg-white text-slate-950">
    <div className="mx-auto max-w-screen-2xl px-4 pb-16 sm:px-6 lg:px-10">
      <Breadcrumb />
      <div className="mb-7 border-b border-slate-100 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">TECH STORE CATALOGUE</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">All products</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">Explore electronics, development boards, sensors, components and project essentials.</p>
      </div>
      <Products />
    </div>
  </main>
);

export default ShopPage;
