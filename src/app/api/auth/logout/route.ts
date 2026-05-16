import { NextRequest } from "next/server";
import { clearAuthCookies, REFRESH_TOKEN_COOKIE } from "@/lib/auth/cookies";
import { revokeRefreshToken } from "@/lib/auth/tokens";
import { jsonSuccess } from "@/lib/api/response";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  if (refreshToken) {
    await revokeRefreshToken(refreshToken);
  }

  const response = jsonSuccess({ message: "Logout realizado" });
  clearAuthCookies().forEach((cookie) => response.cookies.set(cookie));

  return response;
}
