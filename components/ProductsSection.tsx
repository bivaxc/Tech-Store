import React from "react";
import ProductItem from "./ProductItem";
import apiClient from "@/lib/api";
import Link from "next/link";
import { FiArrowRight, FiPackage } from "react-icons/fi";

const ProductsSection = async () => {
  let products = [];

  try {
    const data = await apiClient.get("/api/products");
    if (data.ok) {
      const result = await data.json();
      products = Array.isArray(result) ? result : [];
    } else {
      console.error("Failed to fetch products:", data.statusText);
    }
  } catch (error) {
    console.error("Error fetching products:", error);
  }

  return (
    <section className="bg-white px-5 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-600">THE TECH STORE EDIT</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Popular picks</h2>
            <p className="mt-2 text-sm text-slate-500">Hand-picked essentials for your next build and everyday setup.</p>
          </div>
          <Link href="/shop" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-red-600">View all <FiArrowRight /></Link>
        </div>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {products.slice(0, 8).map((product: any) => (
              <ProductItem key={product.id} product={product} color="black" />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <FiPackage className="mx-auto text-3xl text-slate-400" />
            <p className="mt-3 font-semibold text-slate-800">Products are being prepared</p>
            <p className="mt-1 text-sm text-slate-500">Please check back soon.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
