import { birthMonthToAge, formatAge } from "@/lib/age";
import type { AdoptionSummary, PetSize, PublicationModerationState } from "@/lib/api/models/moderation";

export const STATE_LABEL: Record<PublicationModerationState, string> = {
  ACTIVE: "Activa",
  DELETED_BY_OWNER: "Dada de baja",
  REMOVED_BY_MODERATION: "Eliminada por moderación",
};

const SIZE_MALE: Record<PetSize, string> = { SMALL: "Pequeño", MEDIUM: "Mediano", LARGE: "Grande" };
const SIZE_FEMALE: Record<PetSize, string> = { SMALL: "Pequeña", MEDIUM: "Mediana", LARGE: "Grande" };

type PetFields = Pick<AdoptionSummary, "species" | "sex" | "size" | "estimatedBirthDate">;

export function petMeta(pet: PetFields, today: Date = new Date()): string {
  const female = pet.sex === "FEMALE";
  const species = pet.species === "DOG" ? (female ? "Perra" : "Perro") : female ? "Gata" : "Gato";
  const size = pet.size ? (female ? SIZE_FEMALE : SIZE_MALE)[pet.size] : null;
  return [species, size, formatAge(birthMonthToAge(pet.estimatedBirthDate, today))].filter(Boolean).join(" · ");
}

export function toReviewLabel(count: number): string {
  return count === 1 ? "publicación a revisar" : "publicaciones a revisar";
}
