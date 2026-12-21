import type { Metadata } from "next";
import Link from "next/link";
import PetThumb from "@/app/components/moderation/pet-thumb";
import StateChip from "@/app/components/moderation/state-chip";
import Pagination from "@/app/components/ui/pagination";
import { getReportedPublications } from "@/lib/api/calls/moderation";
import type { Page, ReportedPublication } from "@/lib/api/models/moderation";
import { redirectOnAuthError } from "@/lib/auth/moderator";
import { formatDateTime } from "@/lib/format";
import { petMeta } from "@/lib/moderation/labels";
import { parseReportsQuery, reportsHref, type ReportedFilter } from "@/lib/moderation/reports-query";

export const metadata: Metadata = { title: "Publicaciones reportadas — Adoptr Admin" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const th = "px-4 py-3.5 text-left text-[13px] font-semibold uppercase tracking-[0.08em]";
const td = "border-t border-ink/25 px-4 py-3.5 align-middle";
const actionLink =
  "inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-surface px-[18px] text-[15px] font-bold text-ink no-underline shadow-[2px_2px_0_var(--color-ink)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal";

async function load(filter: ReportedFilter, page: number) {
  const other: ReportedFilter = filter === "PENDING" ? "REMOVED" : "PENDING";
  try {
    return await Promise.all([
      getReportedPublications({ filter, page }),
      getReportedPublications({ filter: other, page: 1 }, 1),
    ]);
  } catch (error) {
    redirectOnAuthError(error);
    throw error;
  }
}

export default async function ReportsPage({ searchParams }: { searchParams: SearchParams }) {
  const query = parseReportsQuery(await searchParams);
  const [current, other] = await load(query.filter, query.page);
  const pendingTotal = query.filter === "PENDING" ? current.totalItems : other.totalItems;
  const removedTotal = query.filter === "REMOVED" ? current.totalItems : other.totalItems;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-soft">Moderación</p>
          <h1 className="mt-0.5 mb-1.5 font-display text-[40px] leading-[1.05] text-primary md:text-[56px]">
            Publicaciones reportadas
          </h1>
          <p className="max-w-[640px] text-[17px] text-ink-soft">
            Publicaciones con reportes de usuarios pendientes de revisión. La identidad de quien reporta no se muestra.
          </p>
        </div>
        <div className="min-w-[150px] rounded-field border-2 border-l-8 border-ink border-l-cta bg-surface px-5 py-3">
          <p className="font-display text-[38px] leading-none">{pendingTotal}</p>
          <p className="text-sm font-semibold">publicaciones a revisar</p>
        </div>
      </div>

      <nav aria-label="Filtro" className="flex flex-wrap gap-3">
        <Tab href={reportsHref({ filter: "PENDING", page: 1 })} current={query.filter === "PENDING"}>
          Pendientes · {pendingTotal}
        </Tab>
        <Tab href={reportsHref({ filter: "REMOVED", page: 1 })} current={query.filter === "REMOVED"}>
          Eliminadas por moderación · {removedTotal}
        </Tab>
      </nav>

      <div className="overflow-x-auto rounded-field border-2 border-ink bg-surface">
        {current.items.length === 0 ? (
          <Empty filter={query.filter} outOfRange={query.page > 1} />
        ) : query.filter === "PENDING" ? (
          <PendingTable page={current} />
        ) : (
          <RemovedTable page={current} />
        )}
      </div>

      <Pagination
        page={query.page}
        totalPages={current.totalPages}
        href={(page) => reportsHref({ filter: query.filter, page })}
      />
    </div>
  );
}

function Tab({ href, current, children }: { href: string; current: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`inline-flex min-h-12 items-center rounded-full border-2 border-ink px-5 text-base font-bold no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal ${
        current ? "bg-primary text-white shadow-[2px_2px_0_var(--color-ink)]" : "bg-surface text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function PublicationCell({ item }: { item: ReportedPublication }) {
  const pet = item.publication;
  return (
    <div className="flex items-center gap-3.5">
      <PetThumb url={pet.coverPhotoUrl} className="h-[57px] w-[76px] rounded-[10px]" />
      <div>
        <p className="font-display text-2xl leading-tight">{pet.petName}</p>
        <p className="text-sm text-ink-soft">
          {petMeta(pet)} · {pet.locality.displayName}
        </p>
      </div>
    </div>
  );
}

function PendingTable({ page }: { page: Page<ReportedPublication> }) {
  return (
    <table className="w-full min-w-[820px] border-separate border-spacing-0">
      <thead className="bg-paper">
        <tr>
          <th scope="col" className={`${th} w-[40%]`}>Publicación</th>
          <th scope="col" className={`${th} w-[18%]`}>Estado</th>
          <th scope="col" className={`${th} w-[14%]`}>Reportes</th>
          <th scope="col" className={`${th} w-[16%]`}>Último</th>
          <th scope="col" className={`${th} w-[12%]`}><span className="sr-only">Acción</span></th>
        </tr>
      </thead>
      <tbody>
        {page.items.map((item) => (
          <tr key={item.publication.id} className="hover:bg-[#FFF8EC]">
            <td className={td}><PublicationCell item={item} /></td>
            <td className={td}><StateChip state={item.state} /></td>
            <td className={td}>
              <span
                aria-label={item.pendingReports === 1 ? "1 reporte pendiente" : `${item.pendingReports} reportes pendientes`}
                className="flex size-[34px] items-center justify-center rounded-full border-[2.5px] border-ink bg-cta font-bold"
              >
                {item.pendingReports}
              </span>
            </td>
            <td className={`${td} text-sm whitespace-nowrap text-ink-soft`}>
              {item.lastReportedAt ? formatDateTime(item.lastReportedAt) : "—"}
            </td>
            <td className={`${td} text-right`}>
              <Link href={`/publications/${item.publication.id}`} className={actionLink}>
                Revisar
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RemovedTable({ page }: { page: Page<ReportedPublication> }) {
  return (
    <table className="w-full min-w-[640px] border-separate border-spacing-0">
      <thead className="bg-paper">
        <tr>
          <th scope="col" className={`${th} w-[60%]`}>Publicación</th>
          <th scope="col" className={`${th} w-[28%]`}>Estado</th>
          <th scope="col" className={`${th} w-[12%]`}><span className="sr-only">Acción</span></th>
        </tr>
      </thead>
      <tbody>
        {page.items.map((item) => (
          <tr key={item.publication.id} className="hover:bg-[#FFF8EC]">
            <td className={td}><PublicationCell item={item} /></td>
            <td className={td}><StateChip state={item.state} /></td>
            <td className={`${td} text-right`}>
              <Link href={`/publications/${item.publication.id}`} className={actionLink}>
                Ver
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Empty({ filter, outOfRange }: { filter: ReportedFilter; outOfRange: boolean }) {
  if (outOfRange) {
    return (
      <div className="px-6 py-14 text-center">
        <p className="font-display text-3xl">No hay nada en esta página</p>
        <Link href={reportsHref({ filter, page: 1 })} className="mt-3 inline-block font-bold text-primary underline">
          Ir a la primera página
        </Link>
      </div>
    );
  }
  if (filter === "REMOVED") {
    return <p className="px-6 py-14 text-center text-ink-soft">No hay publicaciones eliminadas por moderación.</p>;
  }
  return (
    <div className="px-6 py-14 text-center">
      <span className="inline-block rounded-full border-3 border-ink bg-positive p-3.5">
        <svg width="36" height="36" viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-ink">
          <path d="M40 136l56 56 120-128" />
        </svg>
      </span>
      <h2 className="mt-4 mb-1 font-display text-4xl">Sin reportes pendientes</h2>
      <p className="text-ink-soft">Las publicaciones reportadas aparecen en esta bandeja.</p>
    </div>
  );
}
