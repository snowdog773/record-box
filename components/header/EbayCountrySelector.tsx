// components/header/EbayCountrySelector.tsx
"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getCountryConfig } from "@/lib/countries/utils";
import { COUNTRY_LIST, EbayMarketplaceConfig } from "@/lib/countries/config";

export function EbayCountrySelector() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  // Extract current country from pathname (e.g. "/gb/crate/..." -> "gb")
  const pathSegments = pathname.split("/").filter(Boolean);
  const currentCode = pathSegments[0]?.toLowerCase();

  const selectedCountry = getCountryConfig(currentCode);

  const handleCountrySwitch = (targetCountry: EbayMarketplaceConfig) => {
    setIsOpen(false);

    if (targetCountry.code === selectedCountry.code) return;

    const newPathSegments = [...pathSegments];
    if (newPathSegments.length > 0) {
      newPathSegments[0] = targetCountry.code;
    } else {
      newPathSegments.push(targetCountry.code);
    }

    router.push(`/${newPathSegments.join("/")}`);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#161b22] px-3 py-1.5 text-xs font-mono font-semibold text-zinc-300 shadow-sm transition hover:border-zinc-700 hover:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-teal-500/40"
      >
        <span className="text-sm leading-none">{selectedCountry.flag}</span>
        <span className="uppercase">{selectedCountry.code}</span>
        <svg
          className={`h-3 w-3 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl border border-zinc-800 bg-[#161b22]/95 py-1.5 shadow-2xl backdrop-blur-xl z-50">
          <div className="px-3 py-1.5 text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-800/60 mb-1">
            eBay Marketplace
          </div>
          {COUNTRY_LIST.map((country) => (
            <button
              key={country.code}
              onClick={() => handleCountrySwitch(country)}
              className={`flex w-full items-center justify-between px-3 py-2 text-xs font-mono transition ${
                selectedCountry.code === country.code
                  ? "bg-teal-500/10 text-teal-400 font-bold"
                  : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{country.flag}</span>
                <span>{country.name}</span>
              </span>
              <span className="text-[10px] text-zinc-600 font-mono">
                {country.siteId}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
