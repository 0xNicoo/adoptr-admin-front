export const ADOPTR_TIME_ZONE = "America/Argentina/Buenos_Aires";

interface Parts {
  year: number;
  month: number;
  day: number;
  time: string;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function parse(isoLocal: string): Parts {
  const [date, rest = ""] = isoLocal.split("T");
  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day, time: rest.slice(0, 5) };
}

function dayNumber({ year, month, day }: Parts): number {
  return Date.UTC(year, month - 1, day) / 86_400_000;
}

function todayInArgentina(now: Date): Parts {
  return parse(new Intl.DateTimeFormat("en-CA", { timeZone: ADOPTR_TIME_ZONE }).format(now));
}

export function formatDate(iso: string): string {
  const d = parse(iso);
  return `${pad(d.day)}/${pad(d.month)}/${d.year}`;
}

export function formatDateTime(iso: string, now: Date = new Date()): string {
  const d = parse(iso);
  const today = todayInArgentina(now);
  const days = dayNumber(today) - dayNumber(d);
  if (days === 0) return `Hoy · ${d.time}`;
  if (days === 1) return `Ayer · ${d.time}`;
  const day = `${pad(d.day)}/${pad(d.month)}`;
  return d.year === today.year ? `${day} · ${d.time}` : `${day}/${d.year} · ${d.time}`;
}
