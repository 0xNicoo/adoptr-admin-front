"use client";

import { X } from "@phosphor-icons/react";
import { dismissReportAction } from "@/actions/moderation";
import Button from "@/app/components/ui/button";
import { useModerationAction } from "./use-moderation-action";

export default function DismissButton({ reportId }: { reportId: number }) {
  const { pending, run } = useModerationAction();
  return (
    <Button
      variant="secondary"
      size="sm"
      disabled={pending}
      onClick={() => run(() => dismissReportAction(reportId), "Reporte descartado.")}
    >
      <X aria-hidden={true} weight="bold" className="h-4 w-4" />
      {pending ? "Descartando…" : "Descartar"}
    </Button>
  );
}
