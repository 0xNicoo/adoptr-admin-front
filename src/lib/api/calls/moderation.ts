import "server-only";
import { toReportsApiParams, type ReportsQuery } from "@/lib/moderation/reports-query";
import { apiRequest } from "../api";
import { Page, ReportedPublication } from "../models/moderation";

export async function getReportedPublications(query: ReportsQuery, pageSize?: number): Promise<Page<ReportedPublication>> {
  const response = await apiRequest<Page<ReportedPublication>>(
    `/admin/reported-publications?${toReportsApiParams(query, pageSize)}`,
  );
  if (!response.data) {
    throw new Error("Las publicaciones reportadas no devolvieron una página");
  }
  return response.data;
}
