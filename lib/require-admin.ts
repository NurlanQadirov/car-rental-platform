import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

/**
 * Server action-ların qorunması.
 *
 * `middleware.ts` /admin səhifələrini artıq qoruyur, lakin server action-lar
 * ayrıca çağırıla bilən endpoint-lərdir — ona görə hər yazma əməliyyatından
 * əvvəl sessiya bir daha yoxlanılır (defense in depth).
 *
 * Token HMAC ilə imzalanıb və müddəti bitir — cookie-nin dəyərini uydurmaq
 * mümkün deyil.
 */
export async function requireAdmin(): Promise<void> {
  const session = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;

  if (!(await verifySessionToken(session))) {
    redirect("/admin/login");
  }
}
