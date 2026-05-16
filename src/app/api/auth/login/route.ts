import {
  accessTokenCookie,
  refreshTokenCookie,
} from "@/lib/auth/cookies";
import { verifyPassword } from "@/lib/auth/password";
import { toSafeUser } from "@/lib/auth/session";
import { issueAuthTokens } from "@/lib/auth/tokens";
import { jsonError, jsonSuccess } from "@/lib/api/response";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Dados inválidos", 422, {
        code: "VALIDATION_ERROR",
        details: parsed.error.flatten(),
      });
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return jsonError("Credenciais inválidas", 401, {
        code: "INVALID_CREDENTIALS",
      });
    }

    const { accessToken, refreshToken } = await issueAuthTokens(user);
    const response = jsonSuccess({ user: toSafeUser(user) });

    response.cookies.set(accessTokenCookie(accessToken));
    response.cookies.set(refreshTokenCookie(refreshToken));

    return response;
  } catch {
    return jsonError("Erro interno do servidor", 500, {
      code: "INTERNAL_ERROR",
    });
  }
}
