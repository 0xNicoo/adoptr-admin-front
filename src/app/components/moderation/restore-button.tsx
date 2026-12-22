"use client";

import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { restorePublicationAction } from "@/actions/moderation";
import Button from "@/app/components/ui/button";
import { useModerationAction } from "./use-moderation-action";

export default function RestoreButton({ publicationId }: { publicationId: number }) {
  const { pending, run } = useModerationAction();
  return (
    <Button
      variant="primary"
      size="sm"
      disabled={pending}
      onClick={() => run(() => restorePublicationAction(publicationId), "Publicación restaurada.")}
    >
      <ArrowCounterClockwise aria-hidden={true} weight="bold" className="h-5 w-5" />
      {pending ? "Restaurando…" : "Restaurar publicación"}
    </Button>
  );
}
