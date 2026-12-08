import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request) {
  if (request.nextUrl.pathname === "/admin/login") {
    return NextResponse.next();
  }
  const token = request.cookies.get("mbs_admin_session")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  try {
    if (!process.env.AUTH_SECRET) throw new Error("Missing secret");
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.AUTH_SECRET)
    );
    if (payload.role !== "admin") throw new Error("Invalid role");
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/content/:path*", "/api/admin/cloudinary-upload"]
};
