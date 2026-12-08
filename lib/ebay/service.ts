import { getCountryConfig } from "@/lib/countries/utils";
import { buildCategoryEbayQuery } from "@/lib/ebay/queryBuilder";

const EBAY_OAUTH_URL = "https://api.ebay.com/identity/v1/oauth2/token";
const EBAY_API_SCOPE = "https://api.ebay.com/oauth/api_scope";
const TOKEN_REFRESH_BUFFER_MS = 60_000;

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

export interface BrowseItem {
  itemId: string;
  title: string;
  price: string;
  currency: string;
  imageUrl?: string;
  condition?: string;
  itemWebUrl?: string;
  itemAffiliateWebUrl?: string;
  shippingCost?: string;
  sellerName?: string;
  sellerFeedback?: string;
  itemLocation?: string;
}

export interface BrowseSearchResults {
  items: BrowseItem[];
  total: number;
}

export class EbayIntegrationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EbayIntegrationError";
  }
}

let cachedToken: CachedToken | undefined;
let tokenRequest: Promise<string> | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function getAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.accessToken;
  }

  if (!tokenRequest) {
    tokenRequest = requestAccessToken();
  }

  try {
    return await tokenRequest;
  } finally {
    tokenRequest = undefined;
  }
}

async function requestAccessToken(): Promise<string> {
  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new EbayIntegrationError(
      "eBay API credentials are not configured on the server.",
    );
  }

  let response: Response;
  try {
    response = await fetch(EBAY_OAUTH_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        scope: EBAY_API_SCOPE,
      }),
      cache: "no-store",
    });
  } catch {
    throw new EbayIntegrationError("Unable to reach eBay OAuth. Please retry.");
  }

  if (!response.ok) {
    throw new EbayIntegrationError(
      `eBay OAuth rejected the request (HTTP ${response.status}).`,
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new EbayIntegrationError("eBay OAuth returned an invalid response.");
  }

  if (
    !isRecord(payload) ||
    typeof payload.access_token !== "string" ||
    typeof payload.expires_in !== "number"
  ) {
    throw new EbayIntegrationError("eBay OAuth returned an invalid response.");
  }

  cachedToken = {
    accessToken: payload.access_token,
    expiresAt: Date.now() + payload.expires_in * 1000 - TOKEN_REFRESH_BUFFER_MS,
  };

  return cachedToken.accessToken;
}

function toBrowseItem(value: unknown, fallbackCurrency: string): BrowseItem | null {
  if (!isRecord(value) || typeof value.itemId !== "string" || typeof value.title !== "string") {
    return null;
  }

  const price = isRecord(value.price) ? value.price : undefined;
  if (
    !price ||
    (typeof price.value !== "string" && typeof price.value !== "number")
  ) {
    return null;
  }

  const image = isRecord(value.image) ? value.image : undefined;
  const seller = isRecord(value.seller) ? value.seller : undefined;
  const location = isRecord(value.itemLocation) ? value.itemLocation : undefined;
  const shipping = Array.isArray(value.shippingOptions)
    ? value.shippingOptions.find(
        (option): option is Record<string, unknown> =>
          isRecord(option) && isRecord(option.shippingCost),
      )
    : undefined;
  const shippingPrice =
    shipping && isRecord(shipping.shippingCost)
      ? shipping.shippingCost.value
      : undefined;

  return {
    itemId: value.itemId,
    title: value.title,
    price: String(price.value),
    currency:
      typeof price.currency === "string" ? price.currency : fallbackCurrency,
    imageUrl:
      image && typeof image.imageUrl === "string" ? image.imageUrl : undefined,
    condition:
      typeof value.condition === "string" ? value.condition : undefined,
    itemWebUrl:
      typeof value.itemWebUrl === "string" ? value.itemWebUrl : undefined,
    itemAffiliateWebUrl:
      typeof value.itemAffiliateWebUrl === "string"
        ? value.itemAffiliateWebUrl
        : undefined,
    shippingCost:
      typeof shippingPrice === "string" || typeof shippingPrice === "number"
        ? String(shippingPrice)
        : undefined,
    sellerName:
      seller && typeof seller.username === "string"
        ? seller.username
        : undefined,
    sellerFeedback:
      seller && typeof seller.feedbackPercentage === "string"
        ? seller.feedbackPercentage
        : undefined,
    itemLocation:
      location && typeof location.country === "string"
        ? location.country
        : undefined,
  };
}

export async function searchBrowseItems({
  country,
  categorySlug,
  userQuery,
  minPrice,
  maxPrice,
}: {
  country: string;
  categorySlug: string;
  userQuery?: string;
  minPrice?: number;
  maxPrice?: number;
}): Promise<BrowseSearchResults> {
  const countryConfig = getCountryConfig(country);
  const token = await getAccessToken();
  const { endpoint, headers } = buildCategoryEbayQuery({
    country,
    categorySlug,
    userQuery,
    minPrice,
    maxPrice,
    affiliateCampaignId: process.env.EBAY_CAMPAIGN_ID,
  });

  let response: Response;
  try {
    response = await fetch(endpoint, {
      headers: {
        ...headers,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new EbayIntegrationError("Unable to reach eBay Browse. Please retry.");
  }

  if (!response.ok) {
    throw new EbayIntegrationError(
      `eBay Browse could not complete the search (HTTP ${response.status}).`,
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new EbayIntegrationError("eBay Browse returned an invalid response.");
  }

  if (!isRecord(payload) || !Array.isArray(payload.itemSummaries)) {
    throw new EbayIntegrationError("eBay Browse returned an invalid response.");
  }

  const items = payload.itemSummaries
    .map((item) => toBrowseItem(item, countryConfig.currency.code))
    .filter((item): item is BrowseItem => item !== null);

  return {
    items,
    total:
      typeof payload.total === "number" && Number.isFinite(payload.total)
        ? payload.total
        : items.length,
  };
}
