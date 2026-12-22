"use server";

import { ApiError, UNKNOWN_ERROR_CODE } from "@/lib/api/api";
import { getModerator, login } from "@/lib/api/calls/auth";
import { clearAccessToken, setAccessToken } from "@/lib/auth/session";

export type LoginResult = { ok: true } | { ok: false; code: string };

export async function loginAction(credential: string): Promise<LoginResult> {
  if (typeof credential !== "string" || credential.length === 0) {
    return { ok: false, code: "VALIDATION_ERROR" };
  }
  try {
    await setAccessToken(await login(credential));
    await getModerator();
    return { ok: true };
  } catch (error) {
    await clearAccessToken();
    if (error instanceof ApiError && error.status === 403) return { ok: false, code: "ACCESS_DENIED" };
    return { ok: false, code: error instanceof ApiError ? error.code : UNKNOWN_ERROR_CODE };
  }
}

export async function logoutAction(): Promise<void> {
  await clearAccessToken();
}
