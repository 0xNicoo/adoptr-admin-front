import "server-only";
import { toReportsApiParams, type ReportsQuery } from "@/lib/moderation/reports-query";
import { apiRequest } from "../api";
import { ModeratedPublication, Page, ReportedPublication } from "../models/moderation";

export async function getReportedPublications(query: ReportsQuery, pageSize?: number): Promise<Page<ReportedPublication>> {
  const response = await apiRequest<Page<ReportedPublication>>(
    `/admin/reported-publications?${toReportsApiParams(query, pageSize)}`,
  );
  if (!response.data) {
    throw new Error("Las publicaciones reportadas no devolvieron una página");
  }
  return response.data;
}

export async function getModeratedPublication(id: number): Promise<ModeratedPublication> {
  const response = await apiRequest<ModeratedPublication>(`/admin/publications/${id}`);
  if (!response.data) {
    throw new Error("El detalle de moderación no devolvió datos");
  }
  return response.data;
}

export async function removePublication(id: number, reason: string): Promise<void> {
  await apiRequest<void>(`/admin/publications/${id}/removal`, "POST", { reason });
}

export async function restorePublication(id: number): Promise<void> {
  await apiRequest<void>(`/admin/publications/${id}/removal`, "DELETE");
}

export async function dismissReport(id: number): Promise<void> {
  await apiRequest<void>(`/admin/reports/${id}/dismissal`, "POST");
}
