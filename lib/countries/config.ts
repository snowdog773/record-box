// lib/countries/config.ts

export interface EbayMarketplaceConfig {
  code: string; // 2-character ISO code (lowercase for URLs)
  name: string; // Display name
  flag: string; // Emoji flag
  siteId: string; // eBay Global ID header value (X-EBAY-C-MARKETPLACE-ID)
  currency: {
    code: string; // GBP, USD, EUR, etc.
    symbol: string; // £, $, €, etc.
  };
  defaultLanguage: string; // en-GB, en-US, de-DE, etc.
  // Placeholder for future eBay category mapping overrides per region
  categoryOverrides?: Record<string, string>;
}

export const DEFAULT_COUNTRY_CODE = "gb";

export const SUPPORTED_COUNTRIES: Record<string, EbayMarketplaceConfig> = {
  gb: {
    code: "gb",
    name: "United Kingdom",
    flag: "🇬🇧",
    siteId: "EBAY_GB",
    currency: { code: "GBP", symbol: "£" },
    defaultLanguage: "en-GB",
  },
  us: {
    code: "us",
    name: "United States",
    flag: "🇺🇸",
    siteId: "EBAY_US",
    currency: { code: "USD", symbol: "$" },
    defaultLanguage: "en-US",
  },
  de: {
    code: "de",
    name: "Germany",
    flag: "🇩🇪",
    siteId: "EBAY_DE",
    currency: { code: "EUR", symbol: "€" },
    defaultLanguage: "de-DE",
  },
  ca: {
    code: "ca",
    name: "Canada",
    flag: "🇨🇦",
    siteId: "EBAY_CA",
    currency: { code: "CAD", symbol: "CA$" },
    defaultLanguage: "en-CA",
  },
  au: {
    code: "au",
    name: "Australia",
    flag: "🇦🇺",
    siteId: "EBAY_AU",
    currency: { code: "AUD", symbol: "A$" },
    defaultLanguage: "en-AU",
  },
  fr: {
    code: "fr",
    name: "France",
    flag: "🇫🇷",
    siteId: "EBAY_FR",
    currency: { code: "EUR", symbol: "€" },
    defaultLanguage: "fr-FR",
  },
  jp: {
    code: "jp",
    name: "Japan",
    flag: "🇯🇵",
    siteId: "EBAY_JP",
    currency: { code: "JPY", symbol: "¥" },
    defaultLanguage: "ja-JP",
  },
};

export const COUNTRY_LIST = Object.values(SUPPORTED_COUNTRIES);
