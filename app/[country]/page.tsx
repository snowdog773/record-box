import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CrateSearchBox } from "@/components/search/CrateSearchBox";
import { SearchResultStage } from "@/components/deck/SearchResultStage";
import { getCategoryBySlug } from "@/lib/categories/config";
import { getCountryConfig, isValidCountry } from "@/lib/countries/utils";
import { THEME } from "@/lib/theme/config";

interface RegionalHomePageProps {
  params: Promise<{
    country: string;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parsePrice(value?: string): number | undefined | null {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function SearchBoxFallback() {
  return (
    <div
      className={`h-24 w-full max-w-2xl animate-pulse rounded-2xl border border-zinc-800 ${THEME.surface.input}`}
    />
  );
}

function SearchResultFallback() {
  return (
    <div
      className={`aspect-[3/4] w-full max-w-4xl animate-pulse rounded-2xl border border-zinc-800 ${THEME.surface.card} sm:aspect-[4/3]`}
      aria-label="Loading eBay listings"
    />
  );
}

export default function RegionalHomePage(props: RegionalHomePageProps) {
  return (
    <Suspense fallback={<SearchResultFallback />}>
      <RegionalHomeContent {...props} />
    </Suspense>
  );
}

async function RegionalHomeContent({
  params,
  searchParams,
}: RegionalHomePageProps) {
  const [{ country }, search] = await Promise.all([params, searchParams]);

  if (!isValidCountry(country)) {
    notFound();
  }

  const countryConfig = getCountryConfig(country);
  const query = firstValue(search.q)?.trim() ?? "";
  const format = firstValue(search.format) || "vinyl";
  const minValue = firstValue(search.min);
  const maxValue = firstValue(search.max);
  const minPrice = parsePrice(minValue);
  const maxPrice = parsePrice(maxValue);
  const category = getCategoryBySlug(format);

  if (!category) {
    notFound();
  }

  const priceError =
    minPrice === null || maxPrice === null
      ? "Prices must be valid non-negative numbers."
      : minPrice !== undefined &&
          maxPrice !== undefined &&
          minPrice > maxPrice
        ? "The minimum price must not exceed the maximum price."
        : undefined;

  return (
    <div className="flex w-full flex-col items-center space-y-8">
      <Suspense fallback={<SearchBoxFallback />}>
        <CrateSearchBox
          key={`${country}:${query}:${format}:${minValue ?? ""}:${maxValue ?? ""}`}
          country={country}
          initialQuery={query}
          initialFormat={format}
          initialMinPrice={minValue}
          initialMaxPrice={maxValue}
        />
      </Suspense>

      <div className="w-full max-w-4xl">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-mono text-zinc-400">
          <p>
            <span className="font-bold text-zinc-100">
              {country.toUpperCase()} {" // "} {category.name}
            </span>
            {query && <span className="ml-2">“{query}”</span>}
          </p>
          <p>{countryConfig.currency.code}</p>
        </div>
        <Suspense fallback={<SearchResultFallback />}>
          <SearchResultStage
            country={country}
            countryConfig={countryConfig}
            categorySlug={format}
            query={query}
            minPrice={typeof minPrice === "number" ? minPrice : undefined}
            maxPrice={typeof maxPrice === "number" ? maxPrice : undefined}
            priceError={priceError}
          />
        </Suspense>
      </div>
    </div>
  );
}
