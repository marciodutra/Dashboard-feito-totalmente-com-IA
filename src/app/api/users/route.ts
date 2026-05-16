import { NextRequest } from "next/server";
import { Role } from "@/generated/prisma/client";
import { requireAuth } from "@/lib/api/with-auth";
import { jsonSuccess } from "@/lib/api/response";
import { prisma } from "@/lib/db";
export async function GET(request: NextRequest) {
  const auth = await requireAuth(request, [Role.ADMIN]);

  if (auth instanceof Response) {
    return auth;
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return jsonSuccess({ users });
}
