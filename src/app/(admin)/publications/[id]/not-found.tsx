import Button from "@/app/components/ui/button";

export default function NotFound() {
  return (
    <div className="rounded-card border-3 border-ink bg-surface p-8 shadow-panel">
      <h1 className="font-display text-4xl text-primary">No encontramos esta publicación.</h1>
      <div className="mt-5">
        <Button href="/reports" variant="secondary">
          Volver a reportes
        </Button>
      </div>
    </div>
  );
}
