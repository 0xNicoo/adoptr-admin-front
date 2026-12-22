import { describe, expect, it } from "vitest";
import { STATE_LABEL, petMeta, toReviewLabel } from "./labels";

const today = new Date("2026-12-21T09:00:00");

describe("STATE_LABEL", () => {
  it("los tres estados", () =>
    expect(STATE_LABEL).toEqual({
      ACTIVE: "Activa",
      DELETED_BY_OWNER: "Dada de baja",
      REMOVED_BY_MODERATION: "Eliminada por moderación",
    }));
});

describe("petMeta", () => {
  it("perra con tamaño", () =>
    expect(petMeta({ species: "DOG", sex: "FEMALE", size: "MEDIUM", estimatedBirthDate: "2024-12" }, today)).toBe(
      "Perra · Mediana · 2 años",
    ));
  it("perro macho", () =>
    expect(petMeta({ species: "DOG", sex: "MALE", size: "LARGE", estimatedBirthDate: "2021-12" }, today)).toBe(
      "Perro · Grande · 5 años",
    ));
  it("gato sin tamaño", () =>
    expect(petMeta({ species: "CAT", sex: "MALE", size: null, estimatedBirthDate: "2026-04" }, today)).toBe(
      "Gato · 8 meses",
    ));
  it("gata", () =>
    expect(petMeta({ species: "CAT", sex: "FEMALE", size: null, estimatedBirthDate: "2025-12" }, today)).toBe(
      "Gata · 1 año",
    ));
  it("sexo sin determinar usa el masculino", () =>
    expect(petMeta({ species: "DOG", sex: "UNKNOWN", size: "SMALL", estimatedBirthDate: "2026-11" }, today)).toBe(
      "Perro · Pequeño · 1 mes",
    ));
});

describe("toReviewLabel", () => {
  it("una", () => expect(toReviewLabel(1)).toBe("publicación a revisar"));
  it("varias", () => expect(toReviewLabel(3)).toBe("publicaciones a revisar"));
  it("ninguna", () => expect(toReviewLabel(0)).toBe("publicaciones a revisar"));
});
