import "server-only";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/api";
import { getModerator } from "@/lib/api/calls/auth";
import { Moderator } from "@/lib/api/models/moderator";
import { getAccessToken } from "./session";

export const CLEAR_SESSION_PATH = "/auth/clear";
export const DENIED_PATH = `${CLEAR_SESSION_PATH}?denied=1`;

export function redirectOnAuthError(error: unknown): void {
  if (error instanceof ApiError && error.status === 401) redirect(CLEAR_SESSION_PATH);
  if (error instanceof ApiError && error.status === 403) redirect(DENIED_PATH);
}

export async function requireModerator(): Promise<Moderator> {
  if (!(await getAccessToken())) redirect("/login");
  try {
    return await getModerator();
  } catch (error) {
    redirectOnAuthError(error);
    throw error;
  }
}
