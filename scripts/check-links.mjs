/**
 * Daxili link yoxlayıcısı.
 *
 * `npm run build && npm start` işlədikdən sonra:
 *   node scripts/check-links.mjs [http://localhost:3000]
 *
 * Nə yoxlayır:
 *  - sitemap.xml-dəki hər URL 200 qaytarırmı (yönləndirmə ilə bitməməlidir —
 *    sitemap-da yalnız kanonik ünvanlar olmalıdır);
 *  - hər səhifədəki daxili `href`-lər 404 vermirmi;
 *  - yönləndirmə zənciri (redirect → redirect) yoxdurmu;
 *  - `/cars/1` tipli köhnə ünvanlar 301/308 ilə slug ünvanına gedirmi.
 *
 * Xarici linklərə (http başqa domen, tel:, mailto:, wa.me) toxunmur.
 */

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");

/** Yoxlanılacaq köhnə ünvanlar — 301/308 gözlənilir. */
const LEGACY_PATHS = [
  "/az/cars/1",
  "/en/cars/2",
  "/ru/blog/1",
  "/az/blog/3",
];

const problems = [];
const checked = new Map();

function isInternal(href) {
  if (!href) return false;
  if (href.startsWith("#")) return false;
  if (/^(mailto:|tel:|javascript:|data:)/i.test(href)) return false;
  if (href.startsWith("//")) return false;
  if (/^https?:\/\//i.test(href)) return href.startsWith(BASE);
  return href.startsWith("/");
}

function toUrl(href) {
  return href.startsWith("http") ? href : `${BASE}${href}`;
}

/**
 * Yönləndirmələri addım-addım izləyir (zəncir uzunluğunu ölçmək üçün).
 *
 * ISR marşrutları serverin ilk saniyələrində hələ hazırlanmamış ola bilər —
 * ona görə 4xx/5xx cavab bir dəfə təkrar yoxlanılır (saxta xəbərdarlıq olmasın).
 */
async function trace(url, allowRetry = true) {
  const hops = [];
  let current = url;

  for (let i = 0; i < 5; i += 1) {
    const response = await fetch(current, { redirect: "manual" });

    if (response.status >= 300 && response.status < 400) {
      // Bəzi vasitəçilər başlığı birləşdirə bilir — ilk dəyər götürülür.
      const location = (response.headers.get("location") ?? "").split(", ")[0];
      if (location === "") break;
      hops.push({ from: current, status: response.status, to: location });
      current = location.startsWith("http") ? location : `${BASE}${location}`;
      continue;
    }

    if (response.status >= 400 && allowRetry) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return trace(url, false);
    }

    return { status: response.status, hops, final: current, response };
  }

  return { status: 0, hops, final: current, response: null };
}

/** Server hazır olana qədər gözləyir (soyuq başlanğıcda saxta 404 olmasın). */
async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const response = await fetch(`${BASE}/az`, { redirect: "manual" });
      if (response.status < 500) return true;
    } catch {
      // server hələ qalxmayıb
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

async function extractLinks(url) {
  const response = await fetch(url);
  if (!response.ok) return [];
  const html = await response.text();
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  return [...new Set(hrefs.filter(isInternal))];
}

async function main() {
  console.log(`Baza ünvan: ${BASE}\n`);

  if (!(await waitForServer())) {
    console.error(`Server cavab vermir: ${BASE}. Evvelce "npm start" isledin.`);
    process.exit(1);
  }

  /* ---------------------- 1) sitemap.xml -------------------------------- */
  const sitemapResponse = await fetch(`${BASE}/sitemap.xml`);
  if (!sitemapResponse.ok) {
    console.error(`✗ /sitemap.xml ${sitemapResponse.status}`);
    process.exit(1);
  }

  const sitemapXml = await sitemapResponse.text();
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(/^https?:\/\/[^/]+/, BASE)
  );

  console.log(`sitemap.xml: ${sitemapUrls.length} ünvan yoxlanılır...`);

  for (const url of sitemapUrls) {
    const result = await trace(url);
    checked.set(url, result.status);

    if (result.hops.length > 0) {
      problems.push(
        `sitemap ünvanı yönləndirilir (kanonik olmalıdır): ${url} → ${result.hops[0].to}`
      );
    } else if (result.status !== 200) {
      problems.push(`sitemap ünvanı ${result.status}: ${url}`);
    }
  }

  /* ---------------------- 2) səhifələrdəki linklər ----------------------- */
  console.log(`Səhifələrdəki daxili linklər yoxlanılır...`);

  const linkSources = sitemapUrls;
  const seen = new Set();

  for (const source of linkSources) {
    const links = await extractLinks(source);

    for (const href of links) {
      const url = toUrl(href);
      if (seen.has(url)) continue;
      seen.add(url);

      const result = await trace(url);

      if (result.status === 0) {
        problems.push(`yönləndirmə dövrü / çox uzun zəncir: ${url} (mənbə: ${source})`);
      } else if (result.status >= 400) {
        problems.push(`${result.status}: ${url} (mənbə: ${source})`);
      } else if (result.hops.length > 1) {
        problems.push(
          `yönləndirmə zənciri (${result.hops.length} addım): ${url} (mənbə: ${source})`
        );
      }
    }
  }

  /* ---------------------- 3) köhnə ünvanlar ----------------------------- */
  console.log(`Köhnə rəqəm ID ünvanları yoxlanılır...`);

  for (const path of LEGACY_PATHS) {
    const result = await trace(`${BASE}${path}`);
    const first = result.hops[0];

    if (!first) {
      problems.push(`köhnə ünvan yönləndirilmir: ${path} (status ${result.status})`);
    } else if (first.status !== 301 && first.status !== 308) {
      problems.push(
        `köhnə ünvan daimi yönləndirmə vermir (${first.status}, 301/308 gözlənilir): ${path}`
      );
    } else if (result.status !== 200) {
      problems.push(`köhnə ünvanın hədəfi ${result.status}: ${path} → ${result.final}`);
    }
  }

  /* ------------------------------ nəticə -------------------------------- */
  console.log(
    `\nYoxlanıldı: ${sitemapUrls.length} sitemap ünvanı, ${seen.size} daxili link.`
  );

  if (problems.length === 0) {
    console.log("✓ Sınıq link, 404 və ya yönləndirmə zənciri tapılmadı.");
    return;
  }

  console.error(`\n✗ ${problems.length} problem:\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
