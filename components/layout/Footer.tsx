// components/layout/Footer.tsx
import React from "react";
import { BRAND } from "@/lib/brand/config";

export function Footer() {
  return (
    <footer className="py-4 border-t border-zinc-900/60 text-center text-xs text-zinc-600 font-mono">
      {BRAND.name.toUpperCase()} {" // "} GLOBAL PHYSICAL MEDIA DISCOVERY
    </footer>
  );
}
