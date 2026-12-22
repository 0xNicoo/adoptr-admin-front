export type Species = "DOG" | "CAT";
export type PetSex = "MALE" | "FEMALE" | "UNKNOWN";
export type PetSize = "SMALL" | "MEDIUM" | "LARGE";
export type AdoptionStatus = "AVAILABLE" | "ADOPTED";
export type PublicationModerationState = "ACTIVE" | "DELETED_BY_OWNER" | "REMOVED_BY_MODERATION";
export type ReportStatus = "PENDING" | "RESOLVED" | "DISMISSED";
export type ProfileType = "PERSON" | "ORGANIZATION";

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface AdoptionSummary {
  id: number;
  petName: string;
  species: Species;
  sex: PetSex;
  size: PetSize | null;
  estimatedBirthDate: string;
  status: AdoptionStatus;
  coverPhotoUrl: string | null;
  locality: { id: number; name: string; displayName: string };
  province: { id: number; name: string };
  createdAt: string;
  updatedAt: string;
}

export interface ReportedPublication {
  publication: AdoptionSummary;
  state: PublicationModerationState;
  pendingReports: number;
  lastReportedAt: string | null;
}

export interface Owner {
  profileId: number;
  displayName: string;
  profileType: ProfileType;
  photoUrl: string | null;
}

export interface Removal {
  removedAt: string;
  moderatorName: string;
  reason: string;
}

export interface ModeratedReport {
  id: number;
  reasonCode: string;
  reasonLabel: string;
  comment: string | null;
  status: ReportStatus;
  createdAt: string;
  closedAt: string | null;
}

export interface ModeratedPublication {
  publication: AdoptionSummary;
  description: string;
  photoUrls: string[];
  owner: Owner | null;
  state: PublicationModerationState;
  removal: Removal | null;
  reports: ModeratedReport[];
}
