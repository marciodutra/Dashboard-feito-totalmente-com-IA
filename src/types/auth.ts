import type { Role } from "@/generated/prisma/client";

export type JwtPayload = {
  sub: string;
  email: string;
  role: Role;
  type: "access" | "refresh";
};

export type SafeUser = {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  createdAt: Date;
};
