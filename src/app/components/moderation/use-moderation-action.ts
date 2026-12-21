"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { ModerationResult } from "@/actions/moderation";
import { useToast } from "@/app/components/ui/toast";
import { moderationErrorMessage, shouldRefreshOn } from "@/lib/moderation/actions";

export function useModerationAction() {
  const router = useRouter();
  const toast = useToast();
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<ModerationResult>, success: string, onDone?: () => void) {
    startTransition(async () => {
      const result = await action();
      if (result.ok) {
        onDone?.();
        toast(success);
        router.refresh();
        return;
      }
      toast(moderationErrorMessage(result.code));
      if (shouldRefreshOn(result.code)) {
        onDone?.();
        router.refresh();
      }
    });
  }

  return { pending, run };
}
