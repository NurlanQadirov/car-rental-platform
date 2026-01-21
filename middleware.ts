import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["az", "en", "ru"];
const defaultLocale = "az";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Fayllara (şəkil, api, nextjs faylları) toxunma
  if (
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    pathname.startsWith("/api")
  ) {
    return;
  }

  // URL-də dil kodu varmı?
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Dil yoxdursa, 'az' əlavə et
  if (pathnameIsMissingLocale) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url)
    );
  }
}

export const config = {
  matcher: ["/((?!_next).*)"],
};