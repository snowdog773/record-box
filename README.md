## RootBox

RootBox is a physical media discovery app powered by eBay Browse API search across country-specific marketplaces. The current supported URLs include `/gb` and `/us`; marketplace and category data is centralized in `lib/countries/` and `lib/categories/`.

## Configuration

Set these server-side environment variables in `.env.local`:

```env
EBAY_CLIENT_ID=your-ebay-application-client-id
EBAY_CLIENT_SECRET=your-ebay-application-client-secret
EBAY_CAMPAIGN_ID=your-ebay-partner-campaign-id
```

`EBAY_CAMPAIGN_ID` is optional; when configured, Browse API requests include eBay affiliate context and use eBay's affiliate item URL when provided. Keep all values private and do not prefix them with `NEXT_PUBLIC_`. OAuth application tokens are cached in memory per server process and refreshed before expiration.

## Development

```bash
npm install
npm run dev
```

Search pages are rendered on the server and stream results into an interactive card-flipper deck. Each Browse API search requests up to 200 listings. Add new eBay territories through the country and category configs; the existing search and card components consume their locale and currency as props.
