import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

const publicApiRoutes = new Set([
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/refresh",
]);

function getAccessSecret(): Uint8Array {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not set");
  }
  return new TextEncoder().encode(secret);
}

async function hasValidAccessToken(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(token, getAccessSecret());
    return payload.type === "access";
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api")) {
    if (publicApiRoutes.has(pathname)) {
      return NextResponse.next();
    }

    const isAuthenticated = await hasValidAccessToken(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { success: false, error: { message: "Não autenticado", code: "UNAUTHORIZED" } },
        { status: 401 },
      );
    }

    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    const isAuthenticated = await hasValidAccessToken(request);
    if (!isAuthenticated) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
