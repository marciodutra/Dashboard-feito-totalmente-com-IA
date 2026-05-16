import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/api/with-auth";
import { jsonError, jsonSuccess } from "@/lib/api/response";

export async function GET(request: NextRequest) {
  const auth = await requireAuth(request);

  if (auth instanceof Response) {
    return auth;
  }

  return jsonSuccess({ user: auth });
}
