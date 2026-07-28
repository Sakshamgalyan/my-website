import { cookies } from "next/headers";

export const ADMIN_EMAIL = "saksham4503@gmail.com";
export const ADMIN_PASS = "Saksham@1";
export const COOKIE_NAME = "saksham_admin_session";
// Static secure token string for Saksham's admin session
export const ADMIN_TOKEN = "saksham_session_token_9845720938457";

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  return session?.value === ADMIN_TOKEN;
}
