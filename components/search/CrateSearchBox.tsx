// components/search/CrateSearchBox.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CENTRAL_CATEGORIES } from "@/lib/categories/config";
import { THEME } from "@/lib/theme/config";

export interface CrateSearchBoxProps {
  country: string;
  initialQuery?: string;
  initialFormat?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  className?: string;
}

export function CrateSearchBox({
  country,
  initialQuery = "",
  initialFormat = "vinyl",
  initialMinPrice = "",
  initialMaxPrice = "",
  className = "",
}: CrateSearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [format, setFormat] = useState(initialFormat);
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);

  const handleFlip = (e: React.FormEvent) => {
    e.preventDefault();

    const urlParams = new URLSearchParams();
    if (query.trim()) urlParams.set("q", query.trim());
    if (format) urlParams.set("format", format);
    if (minPrice) urlParams.set("min", minPrice);
    if (maxPrice) urlParams.set("max", maxPrice);

    const queryString = urlParams.toString() ? `?${urlParams.toString()}` : "";
    router.push(`/${country}${queryString}`);
  };

  return (
    <form
      onSubmit={handleFlip}
      className={`w-full max-w-2xl space-y-3 text-center ${className}`}
    >
      <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-100 font-mono">
        SELECT YOUR CRATE
      </h1>

      <div
        className={`space-y-2 rounded-2xl border border-zinc-800 ${THEME.surface.input} p-2 shadow-2xl shadow-black backdrop-blur-xl ${THEME.accent.ring} transition-all`}
      >
        <div className="flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 90s Japanese jungle cassettes under £20..."
            aria-label="Search terms"
            className="w-full bg-transparent px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none font-medium"
          />
          <button
            type="submit"
            className={`flex-shrink-0 rounded-xl ${THEME.accent.bg} px-7 py-2.5 text-xs font-black uppercase tracking-wider text-zinc-950 shadow-lg shadow-teal-500/20 ${THEME.accent.hoverBg} active:scale-95 transition-all`}
          >
            FLIP
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-t border-zinc-800/80 pt-2 px-1">
          <div className="relative">
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              aria-label="Media format"
              className={`w-full appearance-none rounded-lg border border-zinc-800 ${THEME.surface.base} px-3 py-1.5 text-xs font-mono text-zinc-300 focus:border-teal-500/60 focus:outline-none cursor-pointer`}
            >
              {CENTRAL_CATEGORIES.map((cat) => (
                <option
                  key={cat.slug}
                  value={cat.slug}
                  className={`${THEME.surface.card} text-zinc-200`}
                >
                  {cat.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-zinc-500 font-mono">
              ▼
            </div>
          </div>

          <div
            className={`flex items-center rounded-lg border border-zinc-800 ${THEME.surface.base} px-2.5 py-1`}
          >
            <span className="text-xs font-mono text-zinc-500 mr-1.5">MIN:</span>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              aria-label="Minimum price"
              className="w-full bg-transparent text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none"
            />
          </div>

          <div
            className={`flex items-center rounded-lg border border-zinc-800 ${THEME.surface.base} px-2.5 py-1`}
          >
            <span className="text-xs font-mono text-zinc-500 mr-1.5">MAX:</span>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Any"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              aria-label="Maximum price"
              className="w-full bg-transparent text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
