import Image from "next/image";

export default function PetThumb({ url, className }: { url: string | null; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border-2 border-ink bg-accent-teal ${className}`}
    >
      {url ? (
        <Image src={url} alt="" fill unoptimized className="object-cover" />
      ) : (
        <svg viewBox="0 0 256 256" fill="currentColor" className="h-1/2 w-1/2 text-ink">
          <circle cx="64" cy="104" r="22" />
          <circle cx="104" cy="60" r="22" />
          <circle cx="152" cy="60" r="22" />
          <circle cx="192" cy="104" r="22" />
          <path d="M128 120c-30 0-58 44-58 72 0 18 14 26 30 26 12 0 18-6 28-6s16 6 28 6c16 0 30-8 30-26 0-28-28-72-58-72z" />
        </svg>
      )}
    </span>
  );
}
