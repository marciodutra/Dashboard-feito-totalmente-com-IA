import { NextResponse } from "next/server";

type ApiSuccess<T> = {
  success: true;
  data: T;
};

type ApiError = {
  success: false;
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
};

export function jsonSuccess<T>(data: T, status = 200) {
  const body: ApiSuccess<T> = { success: true, data };
  return NextResponse.json(body, { status });
}

export function jsonError(
  message: string,
  status = 400,
  options?: { code?: string; details?: unknown },
) {
  const body: ApiError = {
    success: false,
    error: {
      message,
      code: options?.code,
      details: options?.details,
    },
  };
  return NextResponse.json(body, { status });
}
