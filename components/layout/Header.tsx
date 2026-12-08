// components/layout/Header.tsx
import React, { Suspense } from "react";
import Link from "next/link";
import { EbayCountrySelector } from "@/components/header/EbayCountrySelector";
import { BRAND } from "@/lib/brand/config";
import { THEME } from "@/lib/theme/config";

function CountrySelectorFallback() {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg border border-zinc-800 ${THEME.surface.input} px-3 py-1.5 text-xs font-mono text-zinc-500 animate-pulse`}
    >
      <span className="w-4 h-4 rounded-full bg-zinc-800" />
      <span>--</span>
    </div>
  );
}

export function Header() {
  return (
    <header
      className={`h-16 border-b border-zinc-800/60 ${THEME.surface.card}/80 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-50`}
    >
      <Link
        href="/"
        className="flex items-center gap-3 transition opacity-90 hover:opacity-100"
      >
        <div
          className={`h-8 w-8 rounded-lg ${THEME.accent.bg} flex items-center justify-center font-black text-zinc-950 ${THEME.accent.glow}`}
        >
          {BRAND.mark}
        </div>
        <span className="text-base font-black tracking-widest text-zinc-100 font-mono">
          {BRAND.name}
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <Suspense fallback={<CountrySelectorFallback />}>
          <EbayCountrySelector />
        </Suspense>
      </div>
    </header>
  );
}
