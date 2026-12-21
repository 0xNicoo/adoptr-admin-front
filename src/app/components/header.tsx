import Link from "next/link";
import { initials } from "@/lib/auth/access";
import type { Moderator } from "@/lib/api/models/moderator";
import AdminLogo from "./admin-logo";
import LogoutButton from "./logout-button";

export default function Header({ moderator }: { moderator: Moderator }) {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-ink bg-primary">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 md:px-6">
        <Link
          href="/reports"
          className="no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal"
        >
          <AdminLogo />
        </Link>
        <nav aria-label="Secciones" className="flex grow items-center gap-6">
          <Link
            href="/reports"
            aria-current="page"
            className="border-b-3 border-cta py-1.5 font-bold text-surface no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent-teal"
          >
            Reportes
          </Link>
          <span className="hidden items-center gap-2 py-1.5 text-surface/85 sm:flex">
            Estadísticas
            <span className="rounded-md bg-accent-mustard px-1.5 text-[11px] font-bold text-ink">PRÓXIMAMENTE</span>
          </span>
        </nav>
        <div className="flex items-center gap-3 text-surface">
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full border-[2.5px] border-surface bg-cta font-bold text-ink"
          >
            {initials(moderator.name)}
          </span>
          <span className="hidden text-[15px] leading-tight sm:block">
            <strong className="block">{moderator.name}</strong>
            Moderación
          </span>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
