"use client";

import { useEffect, useState } from "react";
import type { BrowseItem } from "@/lib/ebay/service";
import { THEME } from "@/lib/theme/config";

interface CardFlipperDeckProps {
  items: BrowseItem[];
  total: number;
  locale: string;
  currency: string;
}

function formatPrice(value: string, currency: string, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(Number(value));
}

export function CardFlipperDeck({
  items,
  total,
  locale,
  currency,
}: CardFlipperDeckProps) {
  const [storedActiveIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const activeIndex = Math.min(storedActiveIndex, Math.max(items.length - 1, 0));
  const item = items[activeIndex];

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "SELECT", "TEXTAREA", "BUTTON", "A"].includes(target.tagName))
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((activeIndex + 1) % items.length);
        setIsFlipped(false);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((activeIndex - 1 + items.length) % items.length);
        setIsFlipped(false);
      } else if (event.key === " " && item) {
        event.preventDefault();
        setIsFlipped((flipped) => !flipped);
      }
    }

    if (items.length > 0) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, items.length, item]);

  if (!item) {
    return (
      <section
        className={`w-full max-w-4xl rounded-2xl border border-zinc-800 ${THEME.surface.card} p-8 text-center`}
      >
        <h2 className="text-lg font-bold text-zinc-100">No records found</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Try another search or broaden your price range.
        </p>
      </section>
    );
  }

  const itemUrl = item.itemAffiliateWebUrl || item.itemWebUrl;
  const itemPrice = formatPrice(item.price, item.currency || currency, locale);
  const shippingPrice = item.shippingCost
    ? formatPrice(item.shippingCost, item.currency || currency, locale)
    : undefined;

  return (
    <section
      className={`w-full max-w-4xl rounded-2xl border border-zinc-800/80 ${THEME.surface.card} p-5 shadow-2xl shadow-black/40 sm:p-7`}
      aria-label="Record discovery deck"
    >
      <header className="mb-5 flex items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.2em] ${THEME.accent.text}`}>
            Your crate
          </p>
          <h2 className="mt-1 text-sm text-zinc-300">
            {total.toLocaleString(locale)} listings
          </h2>
        </div>
        <p className="font-mono text-xs text-zinc-500" aria-live="polite">
          {activeIndex + 1} / {items.length}
        </p>
      </header>

      <div className="record-card-scene mx-auto w-full max-w-2xl">
        <div className={`record-card${isFlipped ? " is-flipped" : ""}`}>
          <article className="record-card-face flex flex-col overflow-hidden rounded-xl border border-zinc-700 bg-[#08090c]">
            <div
              className="min-h-64 flex-1 bg-cover bg-center bg-no-repeat sm:min-h-80"
              role="img"
              aria-label={item.title}
              style={
                item.imageUrl
                  ? { backgroundImage: `url("${item.imageUrl}")` }
                  : undefined
              }
            >
              {!item.imageUrl && (
                <div className="flex h-full min-h-64 items-center justify-center bg-gradient-to-br from-zinc-900 to-black text-sm text-zinc-500 sm:min-h-80">
                  Image unavailable
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 bg-[#12161f] p-4 sm:p-5">
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-base font-semibold leading-snug text-zinc-100 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-500">
                  {item.condition || "Condition not specified"}
                </p>
              </div>
              <p className={`whitespace-nowrap text-lg font-bold ${THEME.accent.text}`}>
                {itemPrice}
              </p>
            </div>
          </article>

          <article className="record-card-face record-card-back flex flex-col justify-between rounded-xl border border-zinc-700 bg-[#12161f] p-5 sm:p-7">
            <div>
              <p className={`text-xs font-bold uppercase tracking-[0.2em] ${THEME.accent.text}`}>
                Listing details
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-zinc-100">
                {item.title}
              </h3>
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-sm">
                <dt className="text-zinc-500">Price</dt>
                <dd className="text-zinc-200">{itemPrice}</dd>
                {shippingPrice && (
                  <>
                    <dt className="text-zinc-500">Shipping</dt>
                    <dd className="text-zinc-200">{shippingPrice}</dd>
                  </>
                )}
                {item.condition && (
                  <>
                    <dt className="text-zinc-500">Condition</dt>
                    <dd className="text-zinc-200">{item.condition}</dd>
                  </>
                )}
                {item.sellerName && (
                  <>
                    <dt className="text-zinc-500">Seller</dt>
                    <dd className="text-zinc-200">
                      {item.sellerName}
                      {item.sellerFeedback
                        ? ` · ${item.sellerFeedback}% positive`
                        : ""}
                    </dd>
                  </>
                )}
                {item.itemLocation && (
                  <>
                    <dt className="text-zinc-500">Ships from</dt>
                    <dd className="text-zinc-200">{item.itemLocation}</dd>
                  </>
                )}
              </dl>
            </div>
            {itemUrl ? (
              <a
                className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-lg ${THEME.accent.bg} px-5 py-3 text-sm font-bold text-zinc-950 transition ${THEME.accent.hoverBg}`}
                href={itemUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on eBay
              </a>
            ) : (
              <p className="mt-6 text-sm text-zinc-500">
                eBay did not provide a listing link.
              </p>
            )}
          </article>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setActiveIndex((activeIndex - 1 + items.length) % items.length);
            setIsFlipped(false);
          }}
          className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          aria-label="Previous listing"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => setIsFlipped((flipped) => !flipped)}
          className={`rounded-lg border ${THEME.accent.border} px-5 py-2.5 text-sm font-semibold ${THEME.accent.text} transition hover:bg-teal-500/10`}
          aria-label={isFlipped ? "Show listing front" : "Flip listing card"}
          aria-pressed={isFlipped}
        >
          {isFlipped ? "Flip back" : "Flip card"}
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveIndex((activeIndex + 1) % items.length);
            setIsFlipped(false);
          }}
          className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          aria-label="Next listing"
        >
          Next
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-zinc-600">
        Use the left and right arrow keys to browse.
      </p>
    </section>
  );
}
