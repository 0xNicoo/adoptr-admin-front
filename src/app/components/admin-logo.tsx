export default function AdminLogo() {
  return (
    <span className="flex items-center gap-3">
      <span className="font-brand text-[40px] leading-none text-surface [text-shadow:3px_3px_0_var(--color-ink)]">
        Adop<span className="text-cta">tr</span>
      </span>
      <span className="rounded-md border-[2.5px] border-ink bg-accent-mustard px-2.5 py-0.5 text-[13px] font-bold uppercase tracking-[0.08em] text-ink">
        Admin
      </span>
    </span>
  );
}
