"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { sanitize } from "@/lib/sanitize";

const SearchInput = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const router = useRouter();

  const searchProducts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sanitizedSearch = sanitize(searchInput.trim());
    if (!sanitizedSearch) return;
    router.push(`/search?search=${encodeURIComponent(sanitizedSearch)}`);
    setSearchInput("");
  };

  return (
    <form
      className="flex h-9 w-full max-w-xs overflow-hidden rounded-xl border border-emerald-100 bg-white shadow-sm transition focus-within:border-emerald-400 focus-within:shadow-md"
      onSubmit={searchProducts}
      role="search"
    >
      <input
        type="search"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="min-w-0 flex-1 rounded-l-xl border-0 bg-slate-50 px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:outline-none focus:ring-0"
      />
      <button
        type="submit"
        aria-label="Search"
        title="Search"
        className="flex w-10 shrink-0 items-center justify-center bg-emerald-600 text-white transition hover:bg-emerald-700 active:scale-95"
      >
        <FiSearch size={17} aria-hidden="true" />
      </button>
    </form>
  );
};

export default SearchInput;
