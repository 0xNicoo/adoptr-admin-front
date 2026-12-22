"use client";

import { useTransition } from "react";
import { logoutAction } from "@/actions/auth";

export default function LogoutButton() {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await logoutAction();
          window.location.href = "/login";
        })
      }
      className="min-h-11 cursor-pointer rounded-full border-2 border-surface px-4 text-[15px] font-bold text-surface focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal disabled:cursor-wait"
    >
      Salir
    </button>
  );
}
