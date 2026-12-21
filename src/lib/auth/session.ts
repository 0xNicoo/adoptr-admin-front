import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./cookie";

export async function getAccessToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value ?? null;
}

export async function setAccessToken(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
  });
}

export async function clearAccessToken() {
  (await cookies()).delete(SESSION_COOKIE);
}
