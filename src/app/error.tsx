"use client";

import Button from "@/app/components/ui/button";

export default function RootError({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div role="alert" className="max-w-[520px] rounded-card border-3 border-ink bg-surface p-8 shadow-panel">
        <h1 className="font-display text-4xl text-primary">No pudimos conectar con Adoptr</h1>
        <p className="mt-3 text-[17px]">Probá de nuevo en unos minutos.</p>
        <div className="mt-5">
          <Button variant="secondary" onClick={reset}>
            Reintentar
          </Button>
        </div>
      </div>
    </main>
  );
}
