import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy.
 *
 * DİQQƏT — VİZUAL TƏHLÜKƏSİZLİK:
 *  - `style-src` daxilində 'unsafe-inline' MÜTLƏQ qalmalıdır: framer-motion
 *    animasiyaları və Tailwind inline stilləri `style` atributu ilə işləyir.
 *    Onu silsək bütün animasiyalar və düzülüş sınar.
 *  - `script-src` daxilində 'unsafe-inline' Next.js-in hidratasiya skriptləri
 *    üçün lazımdır (nonce istifadə etmək bütün səhifələri dinamik render
 *    etməyə məcbur edərdi — statik generasiya itərdi).
 *  - `frame-src` Google Maps embed-i (ContactClient) üçün açıqdır.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://www.pngmart.com",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-src 'self' https://www.google.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/** Bütün marşrutlara tətbiq olunan təhlükəsizlik başlıqları. */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // HSTS yalnız prod-da — dev-də localhost http üzərindən işləyir.
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
];

const nextConfig: NextConfig = {
  // Server texnologiyasını açıqlayan başlıq göndərilməsin.
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    // Telefonlar üçün (640, 750) balaca versiyaları yaradırıq
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    /*
     * ƏVVƏL: hostname: '**' — yəni şəkil optimizatoru İSTƏNİLƏN domendən
     * şəkil çəkirdi. Bu, saytı açıq proxy-ə (SSRF + trafik sui-istifadəsi)
     * çevirirdi. İndi yalnız faktiki istifadə olunan hostlar açıqdır.
     * Yeni CDN əlavə edildikdə host bura və CSP-dəki `img-src`-ə yazılmalıdır.
     */
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.pngmart.com" },
    ],
    // Optimizatordan qayıdan SVG icra olunmasın deyə.
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Yüklənmiş fayllar: brauzer MIME "təxmin etməsin" və fayl birbaşa
        // açılsa belə heç bir skript/plugin işə düşməsin.
        source: "/uploads/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "default-src 'none'; sandbox" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        // Admin panel keşlənməsin və indekslənməsin.
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, private" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

export default nextConfig;
