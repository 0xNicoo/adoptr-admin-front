# Guía principal para trabajar en adoptr-admin-front

Este repositorio es la administración de Adoptr: la usan solo las personas que moderan. Consume la misma API que [adoptr-front](https://github.com/0xNicoo/adoptr-front) (`adoptr-back`), pero únicamente `POST /auth/oauth` y las rutas `/admin/**`. Antes de editar, leer [lineamientos](docs/arquitectura/lineamientos.md), [integración](docs/arquitectura/integracion.md) y [flujos](docs/producto/flujos-producto.md).

## Reglas de trabajo

- App Router: `src/app` para rutas y composición, `src/lib/api` para contratos y llamadas (solo servidor), `src/lib/auth` para la cookie de sesión, `src/actions` para mutaciones. El JWT no sale del servidor: nada de `NEXT_PUBLIC_*` con secretos ni tokens en componentes cliente.
- Quién modera lo decide el back (`MODERATOR_EMAILS`, 403 `ACCESS_DENIED`). Este front no guarda roles: después del login llama a `GET /admin/me` y, ante un 403 en cualquier pantalla, borra la cookie y vuelve a `/login`. `src/proxy.ts` solo redirige si falta la cookie.
- La cookie se llama `admin_access_token`, no `access_token`: en `localhost` las cookies no se separan por puerto y, con el mismo nombre, la sesión del admin pisaría la del front público.
- La estética es la de `adoptr-front`: `globals.css`, las fuentes y los componentes de `src/app/components/ui/` son copias. Si cambian allá, copiarlos acá a mano.
- Antes de crear una pantalla, confirmar el endpoint en `adoptr-back/docs/arquitectura/api.md` § Moderación y sincronizar los tipos.
- La lógica (formatos, mapeo de errores, validaciones, queries) va en funciones puras en `src/lib/` con su `*.test.ts` al lado. No hay tests de componentes: reportar qué se probó a mano.
- Por cambio: `npm run lint`, `npx tsc --noEmit`, `npm test` y `npm run build`.
- Sin comentarios en el código: el contexto va en estos docs y en los commits.
- Al cambiar arquitectura, contrato o flujos, actualizar el documento existente en `docs/`.

## Navegación

- [Lineamientos](docs/arquitectura/lineamientos.md) · [Integración con la API](docs/arquitectura/integracion.md) · [Flujos](docs/producto/flujos-producto.md)
- [Inicio rápido](README.md)
