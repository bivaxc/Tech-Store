"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

// Change the placeholder here if the store name changes.
export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (value) router.push(`/search?search=${encodeURIComponent(value)}`);
  };

  return (
    <form onSubmit={submit} role="search" className="flex h-12 w-full items-center gap-3 rounded-full bg-[#f1f1f2] px-4">
      <FiSearch className="h-5 w-5 shrink-0 text-[#282828]" />
      <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search TECH STORE" placeholder="Search on TECH STORE" className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-[#282828] outline-none placeholder:text-[#858585] focus:ring-0" />
    </form>
  );
}
