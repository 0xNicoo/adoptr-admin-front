"use server";

import { redirect } from "next/navigation";
import { ApiError, UNKNOWN_ERROR_CODE } from "@/lib/api/api";
import { dismissReport, removePublication, restorePublication } from "@/lib/api/calls/moderation";
import { clearAccessToken } from "@/lib/auth/session";
import { validateRemovalReason } from "@/lib/moderation/actions";

export type ModerationResult = { ok: true } | { ok: false; code: string };

async function run(call: () => Promise<void>): Promise<ModerationResult> {
  let status = 0;
  let code: string;
  try {
    await call();
    return { ok: true };
  } catch (error) {
    status = error instanceof ApiError ? error.status : 0;
    code = error instanceof ApiError ? error.code : UNKNOWN_ERROR_CODE;
  }
  if (status === 401 || status === 403) {
    await clearAccessToken();
    redirect(status === 403 ? "/login?denied=1" : "/login");
  }
  return { ok: false, code };
}

function validId(id: unknown): id is number {
  return Number.isInteger(id) && (id as number) > 0;
}

export async function removePublicationAction(id: number, reason: string): Promise<ModerationResult> {
  if (!validId(id) || typeof reason !== "string") return { ok: false, code: "VALIDATION_ERROR" };
  const checked = validateRemovalReason(reason);
  if (!checked.ok) return { ok: false, code: "VALIDATION_ERROR" };
  return run(() => removePublication(id, checked.reason));
}

export async function restorePublicationAction(id: number): Promise<ModerationResult> {
  if (!validId(id)) return { ok: false, code: "VALIDATION_ERROR" };
  return run(() => restorePublication(id));
}

export async function dismissReportAction(id: number): Promise<ModerationResult> {
  if (!validId(id)) return { ok: false, code: "VALIDATION_ERROR" };
  return run(() => dismissReport(id));
}
