import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

const locales = ["az", "en", "ru"];
const defaultLocale = "az";

/**
 * Admin cavabları heç bir halda keşlənməməli və indekslənməməlidir.
 *
 * Ümumi təhlükəsizlik başlıqları (CSP, XFO, nosniff, HSTS...) `next.config.ts`
 * içindəki `headers()` funksiyasındadır — burada təkrarlanmır ki, cavabda
 * ikiqat başlıq yaranmasın. Burada yalnız middleware-in öz cavablarına
 * (yönləndirmələr daxil) aid olan admin-spesifik başlıqlar var.
 */
function withAdminHeaders(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}

/** `/admin`, `/admin/`, `/admin/...` — hamısı admin sahəsidir. */
function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  /*
   * DİQQƏT: /admin yoxlaması BÜTÜN digər "erkən çıxış" şərtlərindən ƏVVƏL
   * olmalıdır. Əks halda `pathname.includes(".")` kimi bir şərt admin
   * qorumasını tamamilə keçirdə bilər (məs. "/admin/cars/1." kimi yol
   * dinamik [id] seqmentinə uyğun gəlir, amma nöqtəyə görə fayl sayılırdı).
   */
  if (isAdminPath(pathname)) {
    if (pathname === "/admin/login") {
      return withAdminHeaders(NextResponse.next());
    }

    const session = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const valid = await verifySessionToken(session);

    if (!valid) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      // Etibarsız / vaxtı bitmiş cookie brauzerdə qalmasın.
      if (session) response.cookies.delete(ADMIN_SESSION_COOKIE);
      return withAdminHeaders(response);
    }

    return withAdminHeaders(NextResponse.next());
  }

  // Fayllara (şəkil, api, nextjs faylları) toxunma
  if (
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  // robots.txt / sitemap.xml kimi metadata faylları toxunulmaz qalsın
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    return NextResponse.next();
  }

  // URL-də dil kodu varmı?
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Dil yoxdursa, 'az' əlavə et.
  //
  // "/" üçün nəticə "/az" olmalıdır — "/az/" yazılsaydı Next.js sonda əlavə bir
  // yönləndirmə edərdi (yönləndirmə zənciri SEO üçün zərərlidir).
  if (pathnameIsMissingLocale) {
    const suffix = pathname === "/" ? "" : pathname;
    const url = new URL(`/${defaultLocale}${suffix}`, request.url);
    url.search = request.nextUrl.search;
    return NextResponse.redirect(url);
  }

  /*
   * FİLTR / SORĞU PARAMETRLİ ÜNVANLAR: `noindex, follow`.
   *
   * `/az/cars?brand=BMW&price=high` kimi ünvanlar eyni məzmunun süzülmüş
   * variantıdır — indekslənsə dublikat məzmun və "crawl budget" itkisi olur.
   * Canonical onsuz da parametrsiz `/az/cars`-a işarə edir; bu başlıq həmin
   * siqnalı gücləndirir. `follow` qalır ki, avtomobil linkləri izlənsin.
   *
   * Bu, `metadata.robots` ilə edilə BİLMƏZDİ: səhifədə `searchParams` oxumaq
   * onu dinamik render-ə məcbur edərdi və statik generasiya itərdi.
   */
  if (request.nextUrl.search !== "") {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, follow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next).*)"],
};
