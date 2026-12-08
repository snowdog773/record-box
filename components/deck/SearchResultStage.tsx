import { CardFlipperDeck } from "@/components/deck/CardFlipperDeck";
import {
  searchBrowseItems,
  EbayIntegrationError,
} from "@/lib/ebay/service";
import type { BrowseSearchResults } from "@/lib/ebay/service";
import type { EbayMarketplaceConfig } from "@/lib/countries/config";
import { THEME } from "@/lib/theme/config";

interface SearchResultStageProps {
  country: string;
  countryConfig: EbayMarketplaceConfig;
  categorySlug: string;
  query: string;
  minPrice?: number;
  maxPrice?: number;
  priceError?: string;
}

export async function SearchResultStage({
  country,
  countryConfig,
  categorySlug,
  query,
  minPrice,
  maxPrice,
  priceError,
}: SearchResultStageProps) {
  if (priceError) {
    return (
      <div
        className={`w-full max-w-4xl rounded-2xl border border-amber-900/70 ${THEME.surface.card} p-8 text-center`}
        role="alert"
      >
        <h2 className="font-semibold text-amber-200">Check your price range</h2>
        <p className="mt-2 text-sm text-zinc-400">{priceError}</p>
      </div>
    );
  }

  let result:
    | { ok: true; results: BrowseSearchResults }
    | { ok: false; message: string };

  try {
    result = {
      ok: true,
      results: await searchBrowseItems({
        country,
        categorySlug,
        userQuery: query,
        minPrice,
        maxPrice,
      }),
    };
  } catch (error) {
    if (!(error instanceof EbayIntegrationError)) {
      throw error;
    }

    result = { ok: false, message: error.message };
  }

  if (!result.ok) {
    return (
      <div
        className={`w-full max-w-4xl rounded-2xl border border-red-900/70 ${THEME.surface.card} p-8 text-center`}
        role="alert"
      >
        <h2 className="font-semibold text-red-200">
          eBay search is unavailable
        </h2>
        <p className="mt-2 text-sm text-zinc-400">{result.message}</p>
      </div>
    );
  }

  const results = result.results;
  return (
    <CardFlipperDeck
      items={results.items}
      total={results.total}
      locale={countryConfig.defaultLanguage}
      currency={countryConfig.currency.code}
    />
  );
}
