import { describe, expect, it } from "vitest";
import {
  REMOVAL_REASON_MAX,
  moderationErrorMessage,
  pendingText,
  removedToast,
  shouldRefreshOn,
  validateRemovalReason,
} from "./actions";

describe("validateRemovalReason", () => {
  it("en blanco", () => expect(validateRemovalReason("   ")).toEqual({ ok: false, error: "El motivo es obligatorio." }));
  it("recorta", () => expect(validateRemovalReason("  pide plata  ")).toEqual({ ok: true, reason: "pide plata" }));
  it("500 caracteres pasan", () => expect(validateRemovalReason("a".repeat(REMOVAL_REASON_MAX)).ok).toBe(true));
  it("501 no", () =>
    expect(validateRemovalReason("a".repeat(501))).toEqual({
      ok: false,
      error: "El motivo puede tener hasta 500 caracteres.",
    }));
});

describe("moderationErrorMessage", () => {
  it.each([
    ["MODERATION_NOT_ACTIVE", "Esta publicación ya fue dada de baja. Actualizamos la página."],
    ["MODERATION_ADOPTED_NOT_REMOVABLE", "Una publicación adoptada no se puede eliminar."],
    ["MODERATION_NOT_REMOVED", "Esta publicación ya no está eliminada. Actualizamos la página."],
    ["REPORT_NOT_PENDING", "Ese reporte ya estaba cerrado. Actualizamos la página."],
    ["PUBLICATION_NOT_FOUND", "Esta publicación ya no existe."],
    ["REPORT_NOT_FOUND", "Ese reporte ya no existe."],
    ["VALIDATION_ERROR", "Revisá el motivo de la eliminación."],
    ["UNKNOWN_ERROR", "No pudimos completar la acción. Probá de nuevo."],
  ])("%s", (code, text) => expect(moderationErrorMessage(code)).toBe(text));
});

describe("shouldRefreshOn", () => {
  it.each([
    "MODERATION_NOT_ACTIVE",
    "MODERATION_ADOPTED_NOT_REMOVABLE",
    "MODERATION_NOT_REMOVED",
    "REPORT_NOT_PENDING",
    "PUBLICATION_NOT_FOUND",
    "REPORT_NOT_FOUND",
  ])("%s recarga", (code) => expect(shouldRefreshOn(code)).toBe(true));
  it.each(["UNKNOWN_ERROR", "VALIDATION_ERROR"])("%s no", (code) => expect(shouldRefreshOn(code)).toBe(false));
});

describe("pendingText", () => {
  it("uno", () => expect(pendingText(1, 4)).toBe("1 pendiente de 4"));
  it("varios", () => expect(pendingText(2, 3)).toBe("2 pendientes de 3"));
  it("ninguno", () => expect(pendingText(0, 2)).toBe("0 pendientes de 2"));
});

describe("removedToast", () => {
  it("sin pendientes", () => expect(removedToast(0)).toBe("Publicación eliminada."));
  it("uno", () => expect(removedToast(1)).toBe("Publicación eliminada. 1 reporte resuelto."));
  it("varios", () => expect(removedToast(3)).toBe("Publicación eliminada. 3 reportes resueltos."));
});
