import type { PublicationModerationState } from "@/lib/api/models/moderation";
import { STATE_LABEL } from "@/lib/moderation/labels";

const STYLE: Record<PublicationModerationState, string> = {
  ACTIVE: "border-solid border-ink bg-positive-soft text-ink",
  DELETED_BY_OWNER: "border-dashed border-ink-soft bg-disabled text-ink",
  REMOVED_BY_MODERATION: "border-solid border-ink bg-danger text-white",
};

export default function StateChip({ state }: { state: PublicationModerationState }) {
  return (
    <span
      className={`inline-block rounded-full border-[2.5px] px-3 py-0.5 text-sm font-semibold whitespace-nowrap ${STYLE[state]}`}
    >
      {STATE_LABEL[state]}
    </span>
  );
}
