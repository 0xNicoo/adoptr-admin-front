import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DismissButton from "@/app/components/moderation/dismiss-button";
import PetThumb from "@/app/components/moderation/pet-thumb";
import RemoveButton from "@/app/components/moderation/remove-dialog";
import RestoreButton from "@/app/components/moderation/restore-button";
import StateChip from "@/app/components/moderation/state-chip";
import { ApiError } from "@/lib/api/api";
import { getModeratedPublication } from "@/lib/api/calls/moderation";
import type { ModeratedPublication, ModeratedReport, ReportStatus } from "@/lib/api/models/moderation";
import { redirectOnAuthError } from "@/lib/auth/moderator";
import { formatDate, formatDateTime } from "@/lib/format";
import { pendingText } from "@/lib/moderation/actions";
import { petMeta } from "@/lib/moderation/labels";

type Params = Promise<{ id: string }>;

export const metadata: Metadata = { title: "Publicación reportada — Adoptr Admin" };

async function load(rawId: string): Promise<ModeratedPublication> {
  if (!/^\d+$/.test(rawId)) notFound();
  try {
    return await getModeratedPublication(Number(rawId));
  } catch (error) {
    redirectOnAuthError(error);
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

const card = "rounded-field border-2 border-ink bg-surface";
const label = "text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-soft";

export default async function PublicationPage({ params }: { params: Params }) {
  const data = await load((await params).id);
  const pet = data.publication;
  const pending = data.reports.filter((r) => r.status === "PENDING").length;
  const ownerName = data.owner?.displayName ?? "quien la publicó";
  const webUrl = process.env.ADOPTR_WEB_URL;

  return (
    <div className="flex flex-col gap-5">
      <Link
        href="/reports"
        className="inline-flex min-h-11 items-center gap-2 self-start font-bold text-primary no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal"
      >
        <ArrowLeft aria-hidden={true} weight="bold" className="h-5 w-5" />
        Volver a reportes
      </Link>

      <div className="flex flex-col items-start gap-9 lg:flex-row">
        <aside className={`${card} w-full shrink-0 overflow-hidden lg:w-[380px]`}>
          <PetThumb url={data.photoUrls[0] ?? null} className="aspect-[4/3] w-full border-x-0 border-t-0" />
          <div className="flex flex-col gap-3.5 px-[22px] pt-5 pb-6">
            <div>
              <h1 className="font-display text-[44px] leading-[1.05]">{pet.petName}</h1>
              <p className="text-[15px] text-ink-soft">{petMeta(pet)}</p>
              <p className="text-[15px] text-ink-soft">
                {pet.locality.displayName}, {pet.province.name}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <StateChip state={data.state} />
              {pet.status === "ADOPTED" && (
                <span className="inline-block rounded-full border-[2.5px] border-ink bg-surface px-3 py-0.5 text-sm font-semibold">
                  Adoptada
                </span>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-3 text-[15px]">
              <div>
                <dt className={label}>Publicó</dt>
                <dd className="font-semibold">{data.owner?.displayName ?? "—"}</dd>
                {data.owner && (
                  <dd className="text-sm text-ink-soft">
                    {data.owner.profileType === "ORGANIZATION" ? "Organización" : "Particular"}
                  </dd>
                )}
              </div>
              <div>
                <dt className={label}>Publicada el</dt>
                <dd className="font-semibold">{formatDate(pet.createdAt)}</dd>
              </div>
            </dl>
            <p className="text-[15px] leading-[1.55] whitespace-pre-line">{data.description}</p>
            {data.state === "ACTIVE" && webUrl && (
              <a
                href={`${webUrl.replace(/\/$/, "")}/adoptions/${pet.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border-2 border-ink bg-surface px-[18px] text-[15px] font-bold text-ink no-underline shadow-[2px_2px_0_var(--color-ink)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal"
              >
                Ver publicación en Adoptr
                <ArrowUpRight aria-hidden={true} weight="bold" className="h-4 w-4" />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            )}
          </div>
        </aside>

        <section className="flex w-full min-w-0 flex-col gap-6">
          <StatePanel data={data} ownerName={ownerName} pending={pending} />

          <div>
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-[38px] leading-tight">Reportes</h2>
              <span className="text-[15px] text-ink-soft">{pendingText(pending, data.reports.length)}</span>
            </div>
            {data.reports.length === 0 ? (
              <p className="text-ink-soft">Esta publicación no tiene reportes.</p>
            ) : (
              <ul className="flex flex-col gap-3.5">
                {data.reports.map((report) => (
                  <ReportCard key={report.id} report={report} />
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatePanel({ data, ownerName, pending }: { data: ModeratedPublication; ownerName: string; pending: number }) {
  if (data.state === "REMOVED_BY_MODERATION") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-field border-2 border-l-8 border-danger bg-danger-soft px-6 py-[18px]">
        <div className="max-w-[540px]">
          <h2 className="text-[22px] font-bold">Eliminada por moderación</h2>
          {data.removal && (
            <>
              <p className="mt-0.5 text-[15px]">
                {formatDateTime(data.removal.removedAt)} · por {data.removal.moderatorName}
              </p>
              <p className="mt-1.5 text-[15px]">
                <strong>Motivo:</strong> {data.removal.reason}
              </p>
            </>
          )}
        </div>
        <RestoreButton publicationId={data.publication.id} />
      </div>
    );
  }
  if (data.state === "DELETED_BY_OWNER") {
    return (
      <div className="rounded-field border-2 border-ink-soft bg-disabled px-6 py-[18px]">
        <h2 className="text-[22px] font-bold">Dada de baja por quien publicó</h2>
        <p className="mt-0.5 text-[15px]">
          La publicación ya no está visible en Adoptr, por lo que no puede eliminarse ni restaurarse. Descartá los reportes
          pendientes para cerrarla.
        </p>
      </div>
    );
  }
  if (data.publication.status === "ADOPTED") {
    return (
      <div className={`${card} px-6 py-5`}>
        <h2 className="text-[22px] font-bold">Adoptada: no se puede eliminar.</h2>
        <p className="mt-0.5 text-[15px] text-ink-soft">Descartá los reportes pendientes para cerrarla.</p>
      </div>
    );
  }
  return (
    <div className={`${card} flex flex-wrap items-center justify-between gap-4 px-6 py-5`}>
      <div className="max-w-[520px]">
        <h2 className="text-[22px] font-bold">Acciones de moderación</h2>
        <p className="mt-0.5 text-[15px] text-ink-soft">
          Eliminar la publicación la oculta de Adoptr y marca como resueltos sus reportes pendientes. La acción se puede
          revertir.
        </p>
      </div>
      <RemoveButton
        publicationId={data.publication.id}
        petName={data.publication.petName}
        ownerName={ownerName}
        pendingReports={pending}
      />
    </div>
  );
}

const STATUS: Record<ReportStatus, { label: string; className: string }> = {
  PENDING: { label: "Pendiente", className: "border-solid border-ink bg-accent-mustard text-ink" },
  RESOLVED: { label: "Resuelto", className: "border-solid border-ink bg-positive-soft text-ink" },
  DISMISSED: { label: "Descartado", className: "border-dashed border-ink-soft bg-surface text-ink-soft" },
};

function ReportCard({ report }: { report: ModeratedReport }) {
  const status = STATUS[report.status];
  return (
    <li className={`${card} flex flex-wrap items-start justify-between gap-3.5 px-5 py-4`}>
      <div className="min-w-0 flex-[1_1_340px]">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-lg font-bold">{report.reasonLabel}</h3>
          <span className={`inline-block rounded-full border-2 px-3 py-0.5 text-[13px] font-semibold ${status.className}`}>
            {status.label}
          </span>
        </div>
        <p className={`mt-1.5 text-[15px] leading-[1.55] ${report.comment ? "" : "text-ink-soft"}`}>
          {report.comment ? `«${report.comment}»` : "Sin comentario."}
        </p>
        <p className="mt-1.5 text-sm text-ink-soft">{formatDateTime(report.createdAt)}</p>
      </div>
      {report.status === "PENDING" && <DismissButton reportId={report.id} />}
    </li>
  );
}
