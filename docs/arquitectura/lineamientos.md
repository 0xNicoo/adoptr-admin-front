# Lineamientos

## Estructura

- `src/app`: rutas. `(admin)` agrupa las pantallas que piden sesión de moderación; `/login` queda afuera.
- `src/lib/api`: `api.ts` (`apiRequest`, `ApiError`), `calls/` por módulo y `models/` con los tipos del contrato. Todo `server-only`.
- `src/lib/auth`: cookie `admin_access_token` (HttpOnly, `secure`, `sameSite: "strict"`).
- `src/actions`: server actions. Devuelven `{ ok: true }` o `{ ok: false, code }` con el `code` del back; ante 401 o 403 borran la cookie y redirigen.
- `src/lib/*` (fuera de `api` y `auth`): lógica pura, con tests.

## Sistema visual

El mismo que `adoptr-front` (tokens en `src/app/globals.css`, fuentes Geist, Lilita One y Genty). Los componentes de `src/app/components/ui/` son copias de los del front.

## Pruebas

Vitest para la lógica pura (`src/**/*.test.ts`), sin React ni navegador. Las pantallas se verifican con lint, TypeScript, build y prueba manual.
