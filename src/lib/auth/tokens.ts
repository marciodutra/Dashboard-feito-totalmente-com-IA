import type { User } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import {
  hashToken,
  signAccessToken,
  signRefreshToken,
} from "@/lib/auth/jwt";

const REFRESH_TOKEN_DAYS = 7;

export async function issueAuthTokens(user: User) {
  const accessToken = await signAccessToken({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  const refreshToken = await signRefreshToken({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_DAYS);

  await prisma.refreshToken.create({
    data: {
      tokenHash: hashToken(refreshToken),
      userId: user.id,
      expiresAt,
    },
  });

  return { accessToken, refreshToken };
}

export async function revokeRefreshToken(token: string) {
  await prisma.refreshToken.deleteMany({
    where: { tokenHash: hashToken(token) },
  });
}

export async function revokeAllUserRefreshTokens(userId: string) {
  await prisma.refreshToken.deleteMany({ where: { userId } });
}
