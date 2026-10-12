# Painel administrativo desativado

O painel do Payload (`/admin`) e a API REST (`/api`) estão fora do ar desde 12/10/2026.
As rotas foram movidas de `app/(payload)` para cá, então o Next.js não as publica: as duas URLs respondem 404.

Continuam ativos: a configuração do Payload (`payload/payload.config.ts`), as coleções, as migrations
(rodadas no `vercel-build`) e a configuração em si. O site não lê mais o banco: `lib/getSiteSettings.ts` usa os dados de `lib/site.ts` (`CMS_ENABLED = false`).

## Para reativar

```bash
git mv "payload/disabled-admin/(payload)" "app/(payload)"
npx payload generate:importmap
```

E troque `CMS_ENABLED` para `true` em `lib/getSiteSettings.ts`.
