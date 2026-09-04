import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

import { SITE_URL } from "@/lib/seo";

/**
 * Dinamik OpenGraph şəkilləri üçün ortaq karkas.
 *
 * Bütün `opengraph-image.tsx` marşrutları eyni vizual dili işlədir:
 * saytın öz rəngləri (#020202 fon, #D4AF37 vurğu), sol tərəfdə mətn,
 * altda brend zolağı.
 *
 * ŞRİFT NİYƏ REPODA SAXLANILIR?
 * `next/og` (Satori) yalnız TTF/OTF/WOFF qəbul edir və özü ilə gələn default
 * şrift YALNIZ latın hərflərini əhatə edir. Azərbaycan hərfləri (ə ğ ı İ ş)
 * və kiril onda YOXDUR — həmin qliflər boş kvadrat kimi çıxardı. `public/fonts/`
 * içindəki Noto Sans (latin + latin-ext + cyrillic, OFL lisenziyası) bu boşluğu
 * bağlayır və build-i şəbəkədən asılı etmir.
 */

export const ogSize = { width: 1200, height: 630 } as const;

const FONT_DIR = path.join(process.cwd(), "public", "fonts");

type FontConfig = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

let cachedFonts: FontConfig[] | null = null;

/** Şrift faylları bir dəfə oxunur və proses boyu təkrar istifadə olunur. */
export async function ogFonts(): Promise<FontConfig[]> {
  if (cachedFonts) return cachedFonts;

  const [regular, bold] = await Promise.all([
    readFile(path.join(FONT_DIR, "NotoSans-Regular.ttf")),
    readFile(path.join(FONT_DIR, "NotoSans-Bold.ttf")),
  ]);

  cachedFonts = [
    {
      name: "Noto Sans",
      data: regular.buffer.slice(
        regular.byteOffset,
        regular.byteOffset + regular.byteLength
      ) as ArrayBuffer,
      weight: 400,
      style: "normal",
    },
    {
      name: "Noto Sans",
      data: bold.buffer.slice(
        bold.byteOffset,
        bold.byteOffset + bold.byteLength
      ) as ArrayBuffer,
      weight: 700,
      style: "normal",
    },
  ];

  return cachedFonts;
}

const GOLD = "#D4AF37";
const BG = "#020202";

/** Alt zolaqdakı domen — real domen `.env`-dən gəldikdə avtomatik dəyişir. */
const SITE_HOST = new URL(SITE_URL).host.replace(/^www\./, "");

/**
 * OG şəklində render olunmayan qlifləri əvəzləyir.
 *
 * Noto Sans manat işarəsini (₼, U+20BC) SAXLAMIR — həmin simvol şəkildə yanlış
 * qlif kimi çıxırdı. Saytda ₼ olduğu kimi qalır (brauzer şriftləri onu tanıyır),
 * yalnız şəkil generasiyasında "AZN" yazılır.
 *
 *   "450₼-dan"   → "450 AZN-dan"
 *   "от 2500 ₼."  → "от 2500 AZN."
 */
function ogText(value: string): string {
  return value.replace(/\s*₼/g, " AZN");
}

type FrameInput = {
  /** Üstdəki kiçik etiket — brend adı və ya kateqoriya. */
  eyebrow: string;
  /** Əsas başlıq. */
  title: string;
  /** Altdakı bir cümləlik izah. */
  subtitle?: string;
  /** Sağ alt küncdəki vurğu (məs. "450 ₼ / gün"). */
  badge?: string;
};

/**
 * OG şəklinin JSX karkası.
 *
 * Satori CSS-in yalnız bir hissəsini dəstəkləyir (flexbox, mütləq rənglər),
 * ona görə burada Tailwind YOX, açıq `style` obyektləri işlədilir.
 */
export function ogFrame({ eyebrow, title, subtitle, badge }: FrameInput) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: BG,
        // Sağ üst küncdə yumşaq qızılı işıq — saytdakı vurğu effektinin sadə variantı.
        backgroundImage: `radial-gradient(circle at 78% 18%, rgba(212,175,55,0.22) 0%, rgba(2,2,2,0) 55%)`,
        padding: "72px 80px",
        fontFamily: "Noto Sans",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div style={{ width: 48, height: 3, backgroundColor: GOLD }} />
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: GOLD,
            }}
          >
            {ogText(eyebrow)}
          </div>
        </div>

        <div
          style={{
            fontSize: title.length > 60 ? 56 : 70,
            fontWeight: 700,
            lineHeight: 1.12,
            color: "#FFFFFF",
            maxWidth: 980,
          }}
        >
          {ogText(title)}
        </div>

        {subtitle ? (
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#A1A1A1",
              maxWidth: 900,
            }}
          >
            {ogText(subtitle)}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 28,
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#8A8A8A" }}>
          {SITE_HOST}
        </div>

        {badge ? (
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              color: BG,
              backgroundColor: GOLD,
              padding: "12px 28px",
              borderRadius: 999,
            }}
          >
            {ogText(badge)}
          </div>
        ) : null}
      </div>
    </div>
  );
}
