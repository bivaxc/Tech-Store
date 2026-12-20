import React from "react";
import ProductItem from "./ProductItem";
import apiClient from "@/lib/api";
import Link from "next/link";
import { FiArrowRight, FiPackage } from "react-icons/fi";

const ProductsSection = async () => {
  let products = [];
  let failed = false;

  try {
    const response = await apiClient.get("/api/products?mode=catalogue", { cache: "no-store" });
    if (!response.ok) throw new Error(`Product request failed: ${response.status}`);
    const result = await response.json();
    products = Array.isArray(result) ? result : [];
  } catch (error) {
    failed = true;
    console.error("Homepage catalogue error:", error);
  }

  return (
    <section className="animate-fade-up bg-white px-5 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">THE TECH STORE EDIT</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Popular picks</h2>
            <p className="mt-2 text-sm text-slate-500">Explore products available in our catalogue.</p>
          </div>
          <Link href="/shop" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-emerald-700">View all <FiArrowRight /></Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {products.slice(0, 8).map((product: any) => <ProductItem key={product.id} product={product} color="black" />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-emerald-200 bg-[#f5faf6] px-5 py-12 text-center">
            <FiPackage className="mx-auto h-8 w-8 text-emerald-700" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">{failed ? "Products are temporarily unavailable" : "Products are being added"}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">{failed ? "We couldn't connect to the product catalogue. Please try again shortly." : "Our catalogue will appear here as soon as products are published."}</p>
            <Link href="/shop" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800">Open shop <FiArrowRight /></Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
