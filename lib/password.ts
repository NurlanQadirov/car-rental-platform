import "server-only";

import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "crypto";

/**
 * Admin şifrəsinin yoxlanılması.
 *
 * Üstünlük `ADMIN_PASSWORD_HASH`-ə verilir (scrypt, təsadüfi duz ilə).
 * Köhnə quraşdırmalar üçün `ADMIN_PASSWORD` (açıq mətn) fallback kimi qalır,
 * lakin müqayisə hər halda sabit vaxtlı funksiya ilə aparılır.
 *
 * Yeni hash yaratmaq üçün:
 *   node -e "import('./lib/password.js')..."  // və ya aşağıdakı hashPassword()
 */

/**
 * `promisify(scrypt)` seçimli parametrləri tip səviyyəsində itirir,
 * ona görə əl ilə sarınır.
 */
function scryptAsync(
  password: string,
  salt: Buffer,
  keyLength: number,
  options: ScryptOptions
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}

const KEY_LENGTH = 64;
const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1 } as const;

/** `scrypt$N$r$p$<saltHex>$<hashHex>` formatında hash yaradır. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await scryptAsync(password, salt, KEY_LENGTH, {
    ...SCRYPT_PARAMS,
    maxmem: 64 * 1024 * 1024,
  });

  return [
    "scrypt",
    SCRYPT_PARAMS.N,
    SCRYPT_PARAMS.r,
    SCRYPT_PARAMS.p,
    salt.toString("hex"),
    derived.toString("hex"),
  ].join("$");
}

async function verifyScryptHash(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;

  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p)) return false;

  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[4], "hex");
    expected = Buffer.from(parts[5], "hex");
  } catch {
    return false;
  }
  if (salt.length === 0 || expected.length === 0) return false;

  const derived = await scryptAsync(password, salt, expected.length, {
    N,
    r,
    p,
    maxmem: 64 * 1024 * 1024,
  });

  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

/** İki mətni sabit vaxtda müqayisə edir (uzunluq fərqi də sızmasın deyə hash-lənir). */
export function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    // Uzunluqlar fərqlidirsə də eyni miqdarda iş görülsün.
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

/**
 * İstifadəçi adı + şifrəni yoxlayır.
 * Konfiqurasiya yoxdursa `false` qaytarır (fail-closed).
 */
export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const expectedUser = process.env.ADMIN_USERNAME ?? "";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  const plainPassword = process.env.ADMIN_PASSWORD ?? "";

  if (!expectedUser) return false;
  if (!passwordHash && !plainPassword) return false;

  // İstifadəçi adı yanlış olsa belə şifrə yoxlanışı işlədilir ki,
  // cavab müddətindən "bu ad mövcuddur" nəticəsi çıxarılmasın.
  const userOk = safeCompare(username, expectedUser);

  let passwordOk: boolean;
  if (passwordHash) {
    passwordOk = await verifyScryptHash(password, passwordHash);
  } else {
    passwordOk = safeCompare(password, plainPassword);
  }

  return userOk && passwordOk;
}
