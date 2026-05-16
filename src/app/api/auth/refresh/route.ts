import { NextRequest } from "next/server";
import {
  accessTokenCookie,
  refreshTokenCookie,
  REFRESH_TOKEN_COOKIE,
} from "@/lib/auth/cookies";
import { hashToken, verifyRefreshToken } from "@/lib/auth/jwt";
import { toSafeUser } from "@/lib/auth/session";
import { issueAuthTokens, revokeRefreshToken } from "@/lib/auth/tokens";
import { jsonError, jsonSuccess } from "@/lib/api/response";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

    if (!refreshToken) {
      return jsonError("Refresh token ausente", 401, { code: "NO_REFRESH_TOKEN" });
    }

    const payload = await verifyRefreshToken(refreshToken);

    const stored = await prisma.refreshToken.findUnique({
      where: { tokenHash: hashToken(refreshToken) },
      include: { user: true },
    });

    if (!stored || stored.expiresAt < new Date() || stored.userId !== payload.sub) {
      return jsonError("Sessão expirada", 401, { code: "INVALID_REFRESH_TOKEN" });
    }

    await revokeRefreshToken(refreshToken);

    const { accessToken, refreshToken: newRefreshToken } =
      await issueAuthTokens(stored.user);

    const response = jsonSuccess({ user: toSafeUser(stored.user) });
    response.cookies.set(accessTokenCookie(accessToken));
    response.cookies.set(refreshTokenCookie(newRefreshToken));

    return response;
  } catch {
    return jsonError("Sessão inválida", 401, { code: "INVALID_REFRESH_TOKEN" });
  }
}
