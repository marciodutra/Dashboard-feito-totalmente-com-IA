export const ACCESS_TOKEN_COOKIE = "access_token";
export const REFRESH_TOKEN_COOKIE = "refresh_token";

const isProduction = process.env.NODE_ENV === "production";

type AuthCookie = {
  name: string;
  value: string;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "lax";
  path: string;
  maxAge: number;
};

function baseCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export function accessTokenCookie(token: string): AuthCookie {
  return {
    name: ACCESS_TOKEN_COOKIE,
    value: token,
    ...baseCookieOptions(60 * 15),
  };
}

export function refreshTokenCookie(token: string): AuthCookie {
  return {
    name: REFRESH_TOKEN_COOKIE,
    value: token,
    ...baseCookieOptions(60 * 60 * 24 * 7),
  };
}

export function clearAuthCookies(): AuthCookie[] {
  return [ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE].map((name) => ({
    name,
    value: "",
    ...baseCookieOptions(0),
  }));
}
