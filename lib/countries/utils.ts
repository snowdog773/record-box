// lib/countries/utils.ts

import {
  SUPPORTED_COUNTRIES,
  DEFAULT_COUNTRY_CODE,
  EbayMarketplaceConfig
} from './config';

/**
 * Validates whether a country string is supported.
 */
export function isValidCountry(code?: string): boolean {
  if (!code) return false;
  return code.toLowerCase() in SUPPORTED_COUNTRIES;
}

/**
 * Retrieves country configuration by code.
 * Falls back to default country (gb) if code is invalid or missing.
 */
export function getCountryConfig(code?: string): EbayMarketplaceConfig {
  if (!code) return SUPPORTED_COUNTRIES[DEFAULT_COUNTRY_CODE];
  const normalized = code.toLowerCase();
  return SUPPORTED_COUNTRIES[normalized] || SUPPORTED_COUNTRIES[DEFAULT_COUNTRY_CODE];
}

/**
 * Helper to get the eBay API Marketplace Header value (e.g. 'EBAY_GB')
 */
export function getEbayMarketplaceHeader(code?: string): string {
  return getCountryConfig(code).siteId;
}