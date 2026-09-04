/**
 * IndexNow açar faylı — `https://<host>/indexnow-key.txt`.
 *
 * IndexNow protokolu göndərilən açarın sayta məxsus olduğunu bu fayl vasitəsilə
 * yoxlayır. Fayl yalnız açarı (başqa heç nə) `text/plain` kimi qaytarmalıdır.
 *
 * Açar `.env`-dəki `INDEXNOW_KEY`-dən gəlir; təyin edilməyibsə marşrut 404 verir
 * (yanlış konfiqurasiya səssizcə "boş açar" kimi görünməsin deyə).
 */

export const dynamic = "force-static";

export function GET(): Response {
  const key = process.env.INDEXNOW_KEY?.trim();

  if (!key || key.length < 8) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // Açar dəyişməz — uzun keş, amma yenidən doğrulama imkanı ilə.
      "Cache-Control": "public, max-age=3600, must-revalidate",
      "X-Robots-Tag": "noindex",
    },
  });
}
