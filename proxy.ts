// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DEFAULT_COUNTRY = "gb";
const SUPPORTED_COUNTRIES = new Set(["gb", "us", "de", "ca", "au", "fr", "jp"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Intercept root index requests (e.g. https://rootbox.app/)
  if (pathname === "/") {
    // Extract IP geolocation headers provided by Vercel or Cloudflare edge networks
    const geoCountry =
      request.headers.get("x-vercel-ip-country")?.toLowerCase() ||
      request.headers.get("cf-ipcountry")?.toLowerCase();

    // Fall back to 'gb' if geolocation is missing or unsupported
    const targetCountry =
      geoCountry && SUPPORTED_COUNTRIES.has(geoCountry)
        ? geoCountry
        : DEFAULT_COUNTRY;

    // 307 Temporary Redirect to the localized home path (e.g. /gb)
    return NextResponse.redirect(new URL(`/${targetCountry}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Common public asset extensions (.svg, .png, .jpg, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
