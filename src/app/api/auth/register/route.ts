import { Role } from "@/generated/prisma/client";
import {
  accessTokenCookie,
  refreshTokenCookie,
} from "@/lib/auth/cookies";
import { hashPassword } from "@/lib/auth/password";
import { toSafeUser } from "@/lib/auth/session";
import { issueAuthTokens } from "@/lib/auth/tokens";
import { jsonError, jsonSuccess } from "@/lib/api/response";
import { prisma } from "@/lib/db";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Dados inválidos", 422, {
        code: "VALIDATION_ERROR",
        details: parsed.error.flatten(),
      });
    }

    const { email, password, name } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return jsonError("E-mail já cadastrado", 409, { code: "EMAIL_EXISTS" });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        role: Role.USER,
      },
    });

    const { accessToken, refreshToken } = await issueAuthTokens(user);
    const response = jsonSuccess({ user: toSafeUser(user) }, 201);

    response.cookies.set(accessTokenCookie(accessToken));
    response.cookies.set(refreshTokenCookie(refreshToken));

    return response;
  } catch {
    return jsonError("Erro interno do servidor", 500, {
      code: "INTERNAL_ERROR",
    });
  }
}
