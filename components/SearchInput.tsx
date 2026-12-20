// *********************
// Role of the component: Search input element located in the header but it can be used anywhere in your application
// Name of the component: SearchInput.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <SearchInput />
// Input parameters: no input parameters
// Output: form with search input and button
// *********************

"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { sanitize } from "@/lib/sanitize";

const SearchInput = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const router = useRouter();

  // function for modifying URL for searching products
  const searchProducts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Sanitize the search input before using it in URL
    const sanitizedSearch = sanitize(searchInput);
    router.push(`/search?search=${encodeURIComponent(sanitizedSearch)}`);
    setSearchInput("");
  };

  return (
    <form className="order-3 flex w-full justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition focus-within:border-emerald-300 focus-within:shadow-md lg:order-none lg:max-w-sm" onSubmit={searchProducts}>
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search components, sensors, boards, accessories..."
        className="input h-10 min-h-10 w-full rounded-none border-0 bg-slate-50 text-xs outline-none focus:border-0 focus:outline-none focus:ring-0" 
      />
      <button type="submit" className="btn h-10 min-h-10 rounded-none border-0 bg-emerald-600 px-4 text-xs text-white hover:bg-emerald-700" >
        Search
      </button>
    </form>
  );
};

export default SearchInput;
