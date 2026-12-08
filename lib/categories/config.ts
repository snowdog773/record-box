// lib/categories/config.ts

export interface TerritoryCategory {
  slug: string; // e.g., 'vinyl', 'laserdisc'
  name: string; // UI Display Name
  ebayCategoryIds: {
    gb: string; // eBay UK Category ID
    us: string; // eBay US Category ID
    de: string; // eBay Germany Category ID
    ca: string; // eBay Canada Category ID
    au: string; // eBay Australia Category ID
    fr: string; // eBay France Category ID
    jp: string; // eBay Japan Category ID
  };
  defaultKeywords: string; // Fallback search terms for `q=`
}

export const CENTRAL_CATEGORIES: TerritoryCategory[] = [
  {
    slug: "vinyl",
    name: "Vinyl Records & LPs",
    ebayCategoryIds: {
      gb: "176985",
      us: "306",
      de: "176985",
      ca: "306",
      au: "176985",
      fr: "176985",
      jp: "306",
    },
    defaultKeywords: "vinyl record LP",
  },
  {
    slug: "cd",
    name: "Compact Discs (CDs)",
    ebayCategoryIds: {
      gb: "11233",
      us: "11233",
      de: "11233",
      ca: "11233",
      au: "11233",
      fr: "11233",
      jp: "11233",
    },
    defaultKeywords: "music audio cd album",
  },
  {
    slug: "cassette",
    name: "Cassette Tapes",
    ebayCategoryIds: {
      gb: "176984",
      us: "176984",
      de: "176984",
      ca: "176984",
      au: "176984",
      fr: "176984",
      jp: "176984",
    },
    defaultKeywords: "cassette tape album",
  },
  {
    slug: "vhs",
    name: "VHS Tapes",
    ebayCategoryIds: {
      gb: "309",
      us: "309",
      de: "309",
      ca: "309",
      au: "309",
      fr: "309",
      jp: "309",
    },
    defaultKeywords: "vhs movie tape",
  },
  {
    slug: "laserdisc",
    name: "LaserDiscs",
    ebayCategoryIds: {
      gb: "3888",
      us: "3888",
      de: "3888",
      ca: "3888",
      au: "3888",
      fr: "3888",
      jp: "3888",
    },
    defaultKeywords: "laserdisc ld movie",
  },
];

/**
 * Helper to fetch a category by its slug
 */
export function getCategoryBySlug(slug: string): TerritoryCategory | undefined {
  return CENTRAL_CATEGORIES.find((c) => c.slug === slug);
}

/**
 * Helper to retrieve the precise numeric eBay Category ID for a given territory code
 */
export function getEbayCategoryId(
  slug: string,
  countryCode: string,
): string | undefined {
  const category = getCategoryBySlug(slug);
  if (!category) return undefined;

  const normalizedCountry =
    countryCode.toLowerCase() as keyof typeof category.ebayCategoryIds;
  return (
    category.ebayCategoryIds[normalizedCountry] || category.ebayCategoryIds.gb
  );
}
