import Button from "@/app/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="max-w-[520px] rounded-card border-3 border-ink bg-surface p-8 shadow-panel">
        <h1 className="font-display text-4xl text-primary">No encontramos esta página.</h1>
        <div className="mt-5">
          <Button href="/reports" variant="secondary">
            Ir a reportes
          </Button>
        </div>
      </div>
    </main>
  );
}
