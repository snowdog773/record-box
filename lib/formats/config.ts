// lib/formats/config.ts

export interface MediaFormat {
  slug: string; // URL path slug (e.g., 'vinyl', 'minidisc')
  label: string; // UI display label
  icon: string; // Visual descriptor symbol
  defaultQuery: string; // Term attached to eBay API search if needed
}

export const MEDIA_FORMATS: MediaFormat[] = [
  { slug: "all", label: "All Formats", icon: "💿", defaultQuery: "" },
  { slug: "vinyl", label: "Vinyl / LPs", icon: "📻", defaultQuery: "vinyl" },
  { slug: "cd", label: "Compact Disc (CD)", icon: "💿", defaultQuery: "cd" },
  {
    slug: "cassette",
    label: "Cassette Tape",
    icon: "📼",
    defaultQuery: "cassette",
  },
  { slug: "dvd", label: "DVD", icon: "📀", defaultQuery: "dvd" },
  { slug: "vhs", label: "VHS Tape", icon: "📼", defaultQuery: "vhs" },
  { slug: "bluray", label: "Blu-ray / 4K", icon: "💿", defaultQuery: "bluray" },
  { slug: "minidisc", label: "MiniDisc", icon: "💽", defaultQuery: "minidisc" },
  {
    slug: "laserdisc",
    label: "LaserDisc",
    icon: "📀",
    defaultQuery: "laserdisc",
  },
  { slug: "games", label: "Video Games", icon: "🕹️", defaultQuery: "game" },
];

export const DEFAULT_FORMAT = "all";
