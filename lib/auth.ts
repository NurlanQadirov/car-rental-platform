/**
 * Sessiya token-ləri — HMAC-SHA256 ilə imzalanmış, müddəti bitən token.
 *
 * Bu fayl `middleware.ts` tərəfindən də import olunur, ona görə burada
 * YALNIZ edge runtime-da işləyən kod olmalıdır (`next/headers` və Prisma YOX).
 * Yalnız Web Crypto (`globalThis.crypto.subtle`) istifadə olunur.
 *
 * Token formatı:  <base64url(payload)>.<base64url(hmac)>
 * payload:        {"v":1,"sub":"admin","iat":<san>,"exp":<san>,"jti":"<random>"}
 *
 * Server tərəfi yoxlaması üçün `lib/require-admin.ts` faylına bax.
 */

export const ADMIN_SESSION_COOKIE = "admin_session";

/** Sessiyanın ömrü — 8 saat. */
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

/** Secret üçün minimum uzunluq — zəif açarla işə düşməsin. */
const MIN_SECRET_LENGTH = 32;

type SessionPayload = {
  v: number;
  sub: string;
  iat: number;
  exp: number;
  jti: string;
};

/* ------------------------------ Köməkçilər -------------------------------- */

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

/**
 * Sabit vaxtlı müqayisə — imza uzunluğu/məzmunu barədə vaxt sızmasın.
 * (Uzunluq fərqi gizlədilmir, çünki imza uzunluğu həmişə sabitdir.)
 */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Sessiya açarı. Yoxdursa və ya çox qısadırsa — xəta atırıq (fail-closed),
 * çünki əks halda bütün admin panel boş açarla "qorunmuş" sayılardı.
 */
function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `ADMIN_SESSION_SECRET ən azı ${MIN_SECRET_LENGTH} simvol olmalıdır (hazırda: ${secret.length}).`
    );
  }
  return secret;
}

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

async function sign(data: string, secret: string): Promise<string> {
  const key = await importKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(data)
  );
  return base64UrlEncode(new Uint8Array(signature));
}

/* --------------------------------- API ------------------------------------ */

/** Yeni imzalanmış sessiya token-i yaradır. */
export async function createSessionToken(): Promise<string> {
  const secret = getSessionSecret();
  const now = Math.floor(Date.now() / 1000);

  const jtiBytes = new Uint8Array(16);
  crypto.getRandomValues(jtiBytes);

  const payload: SessionPayload = {
    v: 1,
    sub: "admin",
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    jti: base64UrlEncode(jtiBytes),
  };

  const encoded = base64UrlEncode(
    new TextEncoder().encode(JSON.stringify(payload))
  );
  const signature = await sign(encoded, secret);

  return `${encoded}.${signature}`;
}

/**
 * Token-i yoxlayır: imza düzgündürmü və müddəti bitməyibmi?
 * İstənilən problemdə `false` qaytarır — heç bir detal sızdırılmır.
 */
export async function verifySessionToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;

  let secret: string;
  try {
    secret = getSessionSecret();
  } catch {
    // Açar konfiqurasiya olunmayıbsa heç kim daxil ola bilməz.
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [encoded, signature] = parts;
  if (!encoded || !signature) return false;

  let expected: string;
  try {
    expected = await sign(encoded, secret);
  } catch {
    return false;
  }

  if (!timingSafeEqual(signature, expected)) return false;

  const decoded = base64UrlDecode(encoded);
  if (!decoded) return false;

  let payload: SessionPayload;
  try {
    payload = JSON.parse(new TextDecoder().decode(decoded)) as SessionPayload;
  } catch {
    return false;
  }

  if (payload?.v !== 1 || payload.sub !== "admin") return false;
  if (typeof payload.exp !== "number" || typeof payload.iat !== "number") return false;

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp <= now) return false;
  // Gələcəkdə "yaradılmış" və ya həddindən artıq uzun ömürlü token qəbul edilmir.
  if (payload.iat > now + 60) return false;
  if (payload.exp - payload.iat > SESSION_TTL_SECONDS + 60) return false;

  return true;
}

/** Cookie parametrləri — tək yerdə saxlanılır ki, login/logout fərqlənməsin. */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
