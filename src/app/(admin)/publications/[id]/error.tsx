"use client";

import Button from "@/app/components/ui/button";

export default function PublicationError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="rounded-card border-3 border-ink bg-surface p-8 shadow-panel">
      <h1 className="font-display text-4xl text-primary">No pudimos cargar esta publicación</h1>
      <p className="mt-3 text-[17px]">Probá de nuevo en unos minutos.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={reset}>
          Reintentar
        </Button>
        <Button href="/reports" variant="secondary">
          Volver a reportes
        </Button>
      </div>
    </div>
  );
}
