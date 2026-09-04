"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
} from "@/lib/auth";
import { verifyAdminCredentials } from "@/lib/password";
import { checkRateLimit, registerFailure, resetRateLimit } from "@/lib/rate-limit";

export type LoginState = { error?: string };

/** Eyni IP-dən 10 dəqiqə ərzində 5 uğursuz cəhd — sonra 15 dəqiqə blok. */
const LOGIN_LIMIT = {
  limit: 5,
  windowMs: 10 * 60 * 1000,
  blockMs: 15 * 60 * 1000,
} as const;

const MAX_FIELD_LENGTH = 256;

/**
 * Sorğunun IP ünvanı. Proxy arxasında `x-forwarded-for`-un BİRİNCİ dəyəri
 * götürülür; başlıq ümumiyyətlə yoxdursa hamı üçün ortaq açar istifadə olunur
 * (bu halda limit bir az sərt olur, amma qoruma itmir).
 */
async function getClientKey(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip")?.trim() ||
    "unknown";
  return `login:${ip}`;
}

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const rateKey = await getClientKey();

  const preCheck = checkRateLimit(rateKey, LOGIN_LIMIT);
  if (!preCheck.ok) {
    return {
      error: `Çox sayda uğursuz cəhd. ${Math.ceil(
        preCheck.retryAfterSeconds / 60
      )} dəqiqə sonra yenidən yoxlayın.`,
    };
  }

  const rawUsername = formData.get("username");
  const rawPassword = formData.get("password");

  // Yalnız mətn qəbul edilir (fayl və s. deyil) və uzunluq məhdudlaşdırılır.
  if (typeof rawUsername !== "string" || typeof rawPassword !== "string") {
    return { error: "İstifadəçi adı və ya şifrə yanlışdır." };
  }

  const username = rawUsername.slice(0, MAX_FIELD_LENGTH);
  const password = rawPassword.slice(0, MAX_FIELD_LENGTH);

  const valid = await verifyAdminCredentials(username, password);

  if (!valid) {
    const result = registerFailure(rateKey, LOGIN_LIMIT);
    if (!result.ok) {
      return {
        error: `Çox sayda uğursuz cəhd. ${Math.ceil(
          result.retryAfterSeconds / 60
        )} dəqiqə sonra yenidən yoxlayın.`,
      };
    }
    // Səbəb açıqlanmır — istifadəçi adının mövcudluğu sızmasın.
    return { error: "İstifadəçi adı və ya şifrə yanlışdır." };
  }

  resetRateLimit(rateKey);

  let token: string;
  try {
    token = await createSessionToken();
  } catch {
    // ADMIN_SESSION_SECRET yoxdur / zəifdir — sessiya verilmir.
    return { error: "Server konfiqurasiyası tamamlanmayıb. Adminlə əlaqə saxlayın." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, sessionCookieOptions());

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    ...sessionCookieOptions(),
    maxAge: 0,
  });
  redirect("/admin/login");
}
