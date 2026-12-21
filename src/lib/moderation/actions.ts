export const REMOVAL_REASON_MAX = 500;

export type RemovalReasonResult = { ok: true; reason: string } | { ok: false; error: string };

export function validateRemovalReason(reason: string): RemovalReasonResult {
  const trimmed = reason.trim();
  if (!trimmed) return { ok: false, error: "El motivo es obligatorio." };
  if (trimmed.length > REMOVAL_REASON_MAX) {
    return { ok: false, error: `El motivo puede tener hasta ${REMOVAL_REASON_MAX} caracteres.` };
  }
  return { ok: true, reason: trimmed };
}

const MESSAGES: Record<string, string> = {
  MODERATION_NOT_ACTIVE: "Esta publicación ya fue dada de baja. Actualizamos la página.",
  MODERATION_ADOPTED_NOT_REMOVABLE: "Una publicación adoptada no se puede eliminar.",
  MODERATION_NOT_REMOVED: "Esta publicación ya no está eliminada. Actualizamos la página.",
  REPORT_NOT_PENDING: "Ese reporte ya estaba cerrado. Actualizamos la página.",
  PUBLICATION_NOT_FOUND: "Esta publicación ya no existe.",
  REPORT_NOT_FOUND: "Ese reporte ya no existe.",
  VALIDATION_ERROR: "Revisá el motivo de la eliminación.",
};

export function moderationErrorMessage(code: string): string {
  return MESSAGES[code] ?? "No pudimos completar la acción. Probá de nuevo.";
}

const REFRESH_ON = new Set([
  "MODERATION_NOT_ACTIVE",
  "MODERATION_ADOPTED_NOT_REMOVABLE",
  "MODERATION_NOT_REMOVED",
  "REPORT_NOT_PENDING",
  "PUBLICATION_NOT_FOUND",
  "REPORT_NOT_FOUND",
]);

export function shouldRefreshOn(code: string): boolean {
  return REFRESH_ON.has(code);
}

export function pendingText(pending: number, total: number): string {
  return `${pending} ${pending === 1 ? "pendiente" : "pendientes"} de ${total}`;
}

export function removedToast(pending: number): string {
  if (pending === 0) return "Publicación eliminada.";
  return `Publicación eliminada. ${pending === 1 ? "1 reporte resuelto." : `${pending} reportes resueltos.`}`;
}
