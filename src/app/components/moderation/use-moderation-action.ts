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

  function run(
    action: () => Promise<ModerationResult>,
    success: string,
    onDone?: () => void,
    onError?: (message: string) => void,
  ) {
    startTransition(async () => {
      const result = await action();
      if (result.ok) {
        onDone?.();
        toast(success);
        router.refresh();
        return;
      }
      const message = moderationErrorMessage(result.code);
      if (shouldRefreshOn(result.code)) {
        onDone?.();
        toast(message);
        router.refresh();
        return;
      }
      if (onError) onError(message);
      else toast(message);
    });
  }

  return { pending, run };
}
