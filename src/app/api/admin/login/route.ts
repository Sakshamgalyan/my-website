import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_EMAIL, ADMIN_PASS, ADMIN_TOKEN, COOKIE_NAME } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      const cookieStore = await cookies();
      cookieStore.set(COOKIE_NAME, ADMIN_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return NextResponse.json({ ok: true, message: "Logged in successfully" });
    }

    return NextResponse.json({ ok: false, error: "Invalid email or password" }, { status: 401 });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
