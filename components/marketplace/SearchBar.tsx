"use client";

import { FormEvent, useState } from "react";
import { FiSearch } from "react-icons/fi";

type Props = { onSearch: (query: string) => void };

// Shared search component. Change the placeholder here to rename the search prompt.
export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={submit} role="search" className="ts-search">
      <FiSearch aria-hidden="true" size={19} />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search TECH STORE"
        placeholder="Search on TECH STORE"
      />
      {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>×</button>}
    </form>
  );
}
