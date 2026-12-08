import { NextResponse } from "next/server";
import { createSession, sessionCookie, verifyCredentials } from "@/lib/auth";

const attempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  let record = attempts.get(ip);

  if (record && !("lockedUntil" in record)) {
    attempts.delete(ip);
    record = undefined;
  }
  if (record?.lockedUntil) {
    if (now < record.lockedUntil) {
      const retryAfter = Math.ceil((record.lockedUntil - now) / 1000);
      return NextResponse.json(
        { error: `Terlalu banyak percobaan. Coba lagi dalam ${retryAfter} detik.` },
        { status: 429, headers: { "Retry-After": String(retryAfter) } }
      );
    }
    attempts.delete(ip);
    record = undefined;
  }
  if (!record) record = { count: 0, lockedUntil: 0 };

  try {
    const body = await request.json();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (!username || !password) {
      return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 });
    }
    const valid = await verifyCredentials(username, password);
    if (!valid) {
      record.count += 1;
      if (record.count >= MAX_ATTEMPTS) record.lockedUntil = now + LOCKOUT_MS;
      attempts.set(ip, record);
      return NextResponse.json({ error: "Username atau password tidak valid." }, { status: 401 });
    }
    attempts.delete(ip);
    const token = await createSession(username);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(sessionCookie(token));
    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message || "Login gagal." }, { status: 500 });
  }
}
