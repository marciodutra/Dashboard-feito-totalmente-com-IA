import type { Role } from "@/generated/prisma/client";
import { verifyAccessToken } from "@/lib/auth/jwt";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";
import { prisma } from "@/lib/db";
import { jsonError } from "@/lib/api/response";
import type { SafeUser } from "@/types/auth";
import { toSafeUser } from "@/lib/auth/session";
import type { NextRequest } from "next/server";

export async function getUserFromRequest(
  request: NextRequest,
): Promise<SafeUser | null> {
  const token =
    request.cookies.get(ACCESS_TOKEN_COOKIE)?.value ??
    getBearerToken(request);

  if (!token) {
    return null;
  }

  try {
    const payload = await verifyAccessToken(token);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    return user ? toSafeUser(user) : null;
  } catch {
    return null;
  }
}

function getBearerToken(request: NextRequest): string | null {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) {
    return null;
  }
  return header.slice(7);
}

export async function requireAuth(
  request: NextRequest,
  roles?: Role[],
): Promise<SafeUser | Response> {
  const user = await getUserFromRequest(request);

  if (!user) {
    return jsonError("Não autenticado", 401, { code: "UNAUTHORIZED" });
  }

  if (roles && !roles.includes(user.role)) {
    return jsonError("Acesso negado", 403, { code: "FORBIDDEN" });
  }

  return user;
}
