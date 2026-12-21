"use client";

import { Description, Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Trash } from "@phosphor-icons/react";
import { useState } from "react";
import { removePublicationAction } from "@/actions/moderation";
import Button from "@/app/components/ui/button";
import { REMOVAL_REASON_MAX, removedToast, validateRemovalReason } from "@/lib/moderation/actions";
import { useModerationAction } from "./use-moderation-action";

export default function RemoveButton({
  publicationId,
  petName,
  ownerName,
  pendingReports,
}: {
  publicationId: number;
  petName: string;
  ownerName: string;
  pendingReports: number;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { pending, run } = useModerationAction();

  function close() {
    if (pending) return;
    setOpen(false);
    setReason("");
    setError(null);
  }

  function confirm() {
    const checked = validateRemovalReason(reason);
    if (!checked.ok) {
      setError(checked.error);
      return;
    }
    run(
      () => removePublicationAction(publicationId, checked.reason),
      removedToast(pendingReports),
      () => {
        setOpen(false);
        setReason("");
        setError(null);
      },
      setError,
    );
  }

  return (
    <>
      <Button variant="danger" size="sm" onClick={() => setOpen(true)}>
        <Trash aria-hidden={true} weight="bold" className="h-5 w-5" />
        Eliminar publicación
      </Button>
      <Dialog open={open} onClose={close} className="relative z-50">
        <div aria-hidden="true" className="fixed inset-0 bg-ink/60" />
        <div className="fixed inset-0 flex items-center justify-center p-5">
          <DialogPanel className="max-h-[calc(100dvh-2.5rem)] w-full max-w-[560px] overflow-y-auto rounded-field border-2 border-ink bg-surface">
            <div aria-hidden="true" className="h-2 bg-danger" />
            <div className="flex flex-col gap-3.5 px-6 pt-5 pb-6 md:px-[26px]">
              <DialogTitle className="font-display text-[30px] leading-tight md:text-[34px]">
                Eliminar publicación «{petName}»
              </DialogTitle>
              <Description className="text-base">
                La publicación dejará de mostrarse en el catálogo y en el perfil de {ownerName}. Los reportes pendientes (
                {pendingReports}) se marcarán como resueltos.
              </Description>
              <label htmlFor="removal-reason" className="text-[15px] font-bold">
                Motivo de la eliminación
              </label>
              <textarea
                id="removal-reason"
                rows={3}
                maxLength={REMOVAL_REASON_MAX}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setError(null);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby="removal-reason-help"
                placeholder="Ej.: solicita dinero a cambio de la adopción"
                className={`resize-y rounded-field border-3 px-3.5 py-3 text-base text-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal ${
                  error ? "border-danger bg-danger-soft" : "border-ink bg-white"
                }`}
              />
              <div
                id="removal-reason-help"
                role={error ? "alert" : undefined}
                className={`flex justify-between gap-3 text-sm ${error ? "font-semibold text-danger" : "text-ink-soft"}`}
              >
                <span>{error ?? "Obligatorio. Queda registrado en el historial de moderación."}</span>
                <span>
                  {reason.length}/{REMOVAL_REASON_MAX}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap justify-end gap-3">
                <Button variant="secondary" onClick={close} disabled={pending}>
                  Cancelar
                </Button>
                <Button variant="danger" onClick={confirm} disabled={pending}>
                  {pending ? "Eliminando…" : "Eliminar"}
                </Button>
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
