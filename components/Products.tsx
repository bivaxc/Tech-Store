"use client";

import React, { useEffect, useMemo, useState } from "react";
import ProductItem from "./ProductItem";
import apiClient from "@/lib/api";

type StoreProduct = Product & { category?: { name?: string } | null };

const Products = () => {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await apiClient.get("/api/products?mode=catalogue", { cache: "no-store" });
        if (!response.ok) throw new Error("Catalogue could not be loaded");
        const data = await response.json();
        if (active) setProducts(Array.isArray(data) ? data : []);
      } catch {
        if (active) setError("We couldn't load products. Please refresh and try again.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProducts();
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => {
    const names = products
      .map((product) => product.category?.name?.trim())
      .filter((name): name is string => Boolean(name));
    return ["All", ...Array.from(new Set(names)).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const visibleProducts = useMemo(() => {
    const filtered = selectedCategory === "All"
      ? [...products]
      : products.filter((product) => product.category?.name === selectedCategory);
    if (sortBy === "name") filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, selectedCategory, sortBy]);

  return (
    <section className="w-full">
      <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-[#f4faf5] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Browse the catalogue</p>
            <p className="mt-1 text-sm text-slate-600">Choose a product type to narrow the collection.</p>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            Sort
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-500">
              <option value="featured">Featured</option>
              <option value="name">Name A-Z</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Filter products by category">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setSelectedCategory(category)} aria-pressed={selectedCategory === category}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? "border-emerald-700 bg-emerald-700 text-white shadow-sm" : "border-emerald-100 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-800"}`}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">{loading ? "Loading catalogue…" : `Showing ${visibleProducts.length} of ${products.length} products`}</p>
        {selectedCategory !== "All" && <button type="button" onClick={() => setSelectedCategory("All")} className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Clear filter</button>}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-64 animate-pulse rounded-2xl bg-slate-100" />)}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center text-sm text-red-700">{error}</div>
      ) : visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {visibleProducts.map((product) => <ProductItem key={product.id} product={product} color="black" />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-900">No products in this category yet</h3>
          <p className="mt-2 text-sm text-slate-500">Choose another product type to continue browsing.</p>
          <button type="button" onClick={() => setSelectedCategory("All")} className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">Show all products</button>
        </div>
      )}
    </section>
  );
};

export default Products;
