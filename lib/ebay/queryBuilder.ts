// lib/ebay/queryBuilder.ts
import { getCountryConfig } from "@/lib/countries/utils";
import { getCategoryBySlug, getEbayCategoryId } from "@/lib/categories/config";

interface BuildQueryOptions {
  country: string;
  categorySlug: string; // e.g. 'vinyl', 'laserdisc'
  userQuery?: string; // Optional semantic modifier (e.g. 'japanese jazz')
  minPrice?: number;
  maxPrice?: number;
  affiliateCampaignId?: string;
}

export function buildCategoryEbayQuery({
  country,
  categorySlug,
  userQuery,
  minPrice,
  maxPrice,
  affiliateCampaignId,
}: BuildQueryOptions) {
  const countryConfig = getCountryConfig(country);
  const category = getCategoryBySlug(categorySlug);

  // 1. Resolve exact numeric eBay Category ID for this specific territory
  const categoryId = getEbayCategoryId(categorySlug, country);

  // 2. Build keywords: Combine user contextual query + category default keywords
  const baseTerms = userQuery ? userQuery.replace(/-/g, " ") : "";
  const fallbackTerms = category ? category.defaultKeywords : categorySlug;
  const finalKeywords = `${baseTerms} ${fallbackTerms}`.trim();

  // 3. Construct URLSearchParams for eBay Browse API
  const queryParams = new URLSearchParams({
    q: finalKeywords,
    limit: "200",
  });

  if (categoryId) {
    queryParams.append("category_ids", categoryId);
  }

  // 4. Build parametric price filters
  const filters: string[] = [];
  if (minPrice !== undefined || maxPrice !== undefined) {
    const min = minPrice !== undefined ? minPrice : "";
    const max = maxPrice !== undefined ? maxPrice : "";
    filters.push(`price:[${min}..${max}]`);
    filters.push(`priceCurrency:${countryConfig.currency.code}`);
  }

  if (filters.length > 0) {
    queryParams.append("filter", filters.join(","));
  }

  const headers: Record<string, string> = {
    "X-EBAY-C-MARKETPLACE-ID": countryConfig.siteId,
  };

  if (affiliateCampaignId) {
    headers["X-EBAY-C-ENDUSERCTX"] =
      `affiliateCampaignId=${affiliateCampaignId},affiliateReferenceId=rootbox-search,affiliatePlatform=web,affiliateDevice=desktop`;
  }

  return {
    endpoint: `https://api.ebay.com/buy/browse/v1/item_summary/search?${queryParams.toString()}`,
    headers,
  };
}
