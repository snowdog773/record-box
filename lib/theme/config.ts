// lib/theme/config.ts

export const THEME = {
  // Primary Brand Accent (Currently Teal)
  accent: {
    DEFAULT: "teal-500",
    hover: "teal-400",
    light: "teal-300",
    dark: "teal-950",
    text: "text-teal-400",
    bg: "bg-teal-500",
    bgSubtle: "bg-teal-500/10",
    border: "border-teal-500/40",
    ring: "focus-within:border-teal-500/80 focus-within:ring-teal-500/50",
    hoverBg: "hover:bg-teal-400",
    focusBorder: "focus-within:border-teal-500/80",
    focusRing: "focus-within:ring-teal-500/50",
    glow: "shadow-[0_0_20px_rgba(20,184,166,0.3)]",
    glowSubtle: "rgba(20,184,166,0.15)",
  },

  // Background & Surface Layers (Studio Titanium)
  surface: {
    base: "bg-[#0c0e12]",
    card: "bg-[#12161f]",
    input: "bg-[#161b22]",
    subPanel: "bg-[#08090c]",
  },
  shell: {
    body: "bg-[#0c0e12] text-zinc-100 selection:bg-teal-500 selection:text-zinc-950",
    background:
      "bg-gradient-to-b from-[#12161f] via-[#0c0e12] to-[#08090c]",
  },
};
