# adoptr-admin-front

Administración de Adoptr para quienes moderan: publicaciones reportadas, eliminar, restaurar y descartar reportes. Ver [AGENT.md](AGENT.md).

## Desarrollo local

Requisitos: Node.js 22 o más, npm y el backend (`adoptr-back`) corriendo con tu email en `MODERATOR_EMAILS`.

Creá `.env.local` (ignorado por git):

```dotenv
API_URL=http://localhost:8081
NEXT_PUBLIC_GOOGLE_CLIENT_ID=<el-mismo-client-id-que-adoptr-front>
ADOPTR_WEB_URL=http://localhost:3000
```

```bash
npm ci
npm run dev        # http://localhost:3001
npm run lint
npx tsc --noEmit
npm test
npm run build
```

El Client ID de Google tiene que tener `http://localhost:3001` entre sus orígenes autorizados. Si todavía no lo tiene, frená el `npm run dev` del front público y levantá el admin en el 3000, que ya está autorizado: `npm run dev -- -p 3000`.

## Probar con el back

1. Levantá `adoptr-back` con la rama de moderación y tu email de Google en `MODERATOR_EMAILS` (en su `.env.local`).
2. Reportá una publicación desde `adoptr-front` con otra cuenta (o cargá reportes a mano en la base).
3. Entrá al admin: la bandeja tiene que mostrar la publicación en «Pendientes». Desde «Revisar» probá eliminar (con motivo), restaurar y descartar.
4. Con una cuenta que no esté en `MODERATOR_EMAILS`, el login tiene que decir «No tenés acceso a la administración de Adoptr.».
