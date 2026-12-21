export interface Age {
  years: number;
  months: number;
}

function monthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

export function birthMonthToAge(birthMonth: string, today: Date = new Date()): Age {
  const [year, month] = birthMonth.split("-").map(Number);
  const total = Math.max(0, monthIndex(today) - (year * 12 + (month - 1)));
  return { years: Math.floor(total / 12), months: total % 12 };
}

export function formatAge({ years, months }: Age): string {
  const y = years === 1 ? "1 año" : `${years} años`;
  const m = months === 1 ? "1 mes" : `${months} meses`;
  if (years === 0 && months === 0) return "Menos de 1 mes";
  if (years === 0) return m;
  if (months === 0) return y;
  return `${y} y ${m}`;
}
