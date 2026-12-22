"use client";

import Script from "next/script";
import { useCallback, useRef, useState } from "react";
import { loginAction } from "@/actions/auth";
import AdminLogo from "@/app/components/admin-logo";
import { loginErrorMessage } from "@/lib/auth/access";

interface GoogleCredentialResponse {
  credential: string;
}

interface GoogleButtonOptions {
  theme: "outline" | "filled_blue" | "filled_black";
  size: "large" | "medium" | "small";
  shape: "pill" | "rectangular";
  text: "continue_with" | "signin_with" | "signup_with";
  locale: string;
  width: number;
}

interface GoogleAccountsId {
  initialize(config: { client_id: string; callback: (response: GoogleCredentialResponse) => void }): void;
  renderButton(parent: HTMLElement, options: GoogleButtonOptions): void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
  }
}

type Status = "loading" | "ready" | "signing-in" | "unavailable";

export default function LoginCard({ denied }: { denied: boolean }) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<string | null>(denied ? loginErrorMessage("ACCESS_DENIED") : null);

  const handleCredentialResponse = useCallback(async (response: GoogleCredentialResponse) => {
    setStatus("signing-in");
    setError(null);
    try {
      const result = await loginAction(response.credential);
      if (result.ok) {
        window.location.href = "/reports";
        return;
      }
      setError(loginErrorMessage(result.code));
    } catch {
      setError(loginErrorMessage("UNKNOWN_ERROR"));
    }
    setStatus("ready");
  }, []);

  const renderGoogleButton = useCallback(() => {
    const container = buttonRef.current;
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!window.google || !container || !clientId) {
      setStatus("unavailable");
      return;
    }
    window.google.accounts.id.initialize({ client_id: clientId, callback: handleCredentialResponse });
    window.google.accounts.id.renderButton(container, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "signin_with",
      locale: "es",
      width: Math.min(360, Math.max(200, container.offsetWidth)),
    });
    setStatus("ready");
  }, [handleCredentialResponse]);

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div aria-hidden="true" className="halftone fixed inset-0 -z-10" />
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={renderGoogleButton}
        onError={() => setStatus("unavailable")}
      />
      <div className="w-full max-w-md overflow-hidden rounded-card border-3 border-ink bg-surface shadow-panel">
        <div className="halftone flex justify-center border-b-3 border-ink bg-primary px-6 py-8">
          <AdminLogo />
        </div>
        <div className="flex flex-col gap-5 px-6 py-8 sm:px-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl leading-tight text-primary">Administración Adoptr</h1>
            <p className="text-[17px] leading-relaxed">Ingresá con tu cuenta de Google de moderador.</p>
          </div>
          <div className="rounded-full border-3 border-ink bg-white p-1.5 shadow-hard">
            <div className="relative flex min-h-11 items-center justify-center">
              <div ref={buttonRef} className="w-full [&>div]:mx-auto" />
              {status === "loading" && (
                <p className="absolute inset-0 flex items-center justify-center text-base font-bold text-ink-soft">
                  Cargando…
                </p>
              )}
            </div>
          </div>
          <div aria-live="polite">
            {status === "signing-in" && <p className="text-center font-bold">Ingresando…</p>}
          </div>
          {error && (
            <p
              role="alert"
              className="rounded-field border-[2.5px] border-danger bg-danger-soft px-4 py-3 text-[15px] font-semibold text-danger"
            >
              {error}
            </p>
          )}
          {status === "unavailable" && (
            <p role="alert" className="text-center font-semibold text-danger">
              No pudimos cargar el botón de Google. Recargá la página para intentar de nuevo.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
