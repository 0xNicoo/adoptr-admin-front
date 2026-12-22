export function loginErrorMessage(code: string): string {
  return code === "ACCESS_DENIED"
    ? "No tenés acceso a la administración de Adoptr."
    : "No pudimos iniciar sesión. Probá de nuevo.";
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0].charAt(0);
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
  return (first + last).toUpperCase();
}
