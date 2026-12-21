export type ReportedFilter = "PENDING" | "REMOVED";

export interface ReportsQuery {
  filter: ReportedFilter;
  page: number;
}

export const REPORTS_PAGE_SIZE = 20;

type Params = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseReportsQuery(params: Params): ReportsQuery {
  const filter = first(params.filter)?.toUpperCase() === "REMOVED" ? "REMOVED" : "PENDING";
  const raw = first(params.page);
  const page = raw && /^\d{1,9}$/.test(raw) && Number(raw) >= 1 ? Number(raw) : 1;
  return { filter, page };
}

export function toReportsApiParams(q: ReportsQuery, pageSize: number = REPORTS_PAGE_SIZE): string {
  return new URLSearchParams({ filter: q.filter, page: String(q.page - 1), pageSize: String(pageSize) }).toString();
}

export function reportsHref(q: ReportsQuery): string {
  const params = new URLSearchParams();
  if (q.filter === "REMOVED") params.set("filter", "removed");
  if (q.page > 1) params.set("page", String(q.page));
  const query = params.toString();
  return query ? `/reports?${query}` : "/reports";
}
