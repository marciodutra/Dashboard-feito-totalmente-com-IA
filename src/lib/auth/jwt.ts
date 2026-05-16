import { createHash } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import type { Role } from "@/generated/prisma/client";
import type { JwtPayload } from "@/types/auth";

const accessSecret = () =>
  new TextEncoder().encode(requiredEnv("JWT_ACCESS_SECRET"));

const refreshSecret = () =>
  new TextEncoder().encode(requiredEnv("JWT_REFRESH_SECRET"));

function requiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function signAccessToken(payload: {
  sub: string;
  email: string;
  role: Role;
}): Promise<string> {
  return new SignJWT({
    email: payload.email,
    role: payload.role,
    type: "access",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_ACCESS_EXPIRES_IN ?? "15m")
    .sign(accessSecret());
}

export async function signRefreshToken(payload: {
  sub: string;
  email: string;
  role: Role;
}): Promise<string> {
  return new SignJWT({
    email: payload.email,
    role: payload.role,
    type: "refresh",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_REFRESH_EXPIRES_IN ?? "7d")
    .sign(refreshSecret());
}

export async function verifyAccessToken(token: string): Promise<JwtPayload> {
  return verifyToken(token, "access", accessSecret());
}

export async function verifyRefreshToken(token: string): Promise<JwtPayload> {
  return verifyToken(token, "refresh", refreshSecret());
}

async function verifyToken(
  token: string,
  expectedType: JwtPayload["type"],
  secret: Uint8Array,
): Promise<JwtPayload> {
  const { payload } = await jwtVerify(token, secret);

  if (
    typeof payload.sub !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.role !== "string" ||
    payload.type !== expectedType
  ) {
    throw new Error("Invalid token payload");
  }

  return {
    sub: payload.sub,
    email: payload.email,
    role: payload.role as Role,
    type: expectedType,
  };
}
