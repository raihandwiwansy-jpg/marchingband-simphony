import "server-only";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const sessionName = "mbs_admin_session";

function secret() {
  if (!process.env.AUTH_SECRET) throw new Error("AUTH_SECRET is not configured.");
  return new TextEncoder().encode(process.env.AUTH_SECRET);
}

export async function verifyCredentials(username, password) {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD_HASH) return false;
  if (username !== process.env.ADMIN_USERNAME) return false;
  return bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
}

export async function createSession(username) {
  return new SignJWT({ sub: username, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
}

export async function verifySession(token) {
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin" ? payload : null;
  } catch {
    return null;
  }
}

export async function getSession() {
  const store = await cookies();
  const token = store.get(sessionName)?.value;
  return token ? verifySession(token) : null;
}

export function sessionCookie(token) {
  return {
    name: sessionName,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8
  };
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

export function clearSessionCookie() {
  return {
    name: sessionName,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0
  };
}
