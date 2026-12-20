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
    <form className="order-3 flex w-full justify-center lg:order-none lg:max-w-sm" onSubmit={searchProducts}>
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search components, sensors, boards, accessories..."
        className="input input-bordered h-10 min-h-10 w-full rounded-r-none border-slate-200 bg-slate-50 text-xs outline-none focus:border-emerald-300 focus:outline-none" 
      />
      <button type="submit" className="btn h-10 min-h-10 rounded-l-none rounded-r-xl border-0 bg-emerald-600 px-3 text-xs text-white hover:bg-emerald-600" >
        Search
      </button>
    </form>
  );
};

export default SearchInput;
