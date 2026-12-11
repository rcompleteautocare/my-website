<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# What this repo contains

One Next.js app with two halves. Full conventions are in `CLAUDE.md`.

1. **Public site**: the marketing and local-SEO site for R Complete Auto Care
   (service, city, make/model, symptom, repair-guide and warranty pages).
2. **Command Center**: a private, login-gated operations dashboard backed by
   Postgres through Prisma.

## Command Center

- **Routes**: `/login` (sign-in) and `/command-center` with `customers`,
  `repair-orders`, `used-cars`, `reports` and `settings`. Its data endpoints
  are `/api/search`, `/api/caller-context`, `/api/customers/[id]/profile`,
  `/api/integrations/health` and `/api/integrations/sync` (daily cron). All
  of them are `noindex` and require a session or a secret.
- **Auth**: next-auth v5 credentials provider in `auth.ts`, JWT sessions.
  `proxy.ts` redirects unauthenticated `/command-center` requests to `/login`.
  Server actions and route handlers each call `auth()` themselves. Env vars:
  `AUTH_SECRET`, `AUTH_TRUST_HOST`, `DEMO_ADMIN_EMAIL` and
  `DEMO_ADMIN_PASSWORD_HASH` (a bcrypt hash from `npm run hash-password`).
  Sign-in fails closed if the email or hash is missing or malformed.
- **Database**: `prisma/schema.prisma` (PostgreSQL, `DATABASE_URL`).
  - `npm run db:generate` generates the client (`build` and `postinstall` also run it).
  - `npm run db:migrate` runs `prisma migrate dev`. There is no
    `prisma/migrations/` folder yet, so the first run creates the initial migration.
  - `npm run db:seed` runs `prisma/seed.ts`, which **deletes every row in every
    table** before inserting sample data. Run it only against a throwaway local
    database.
- **Production status**: `DATABASE_URL` is not set in the Vercel project. The
  dashboard routes are deployed but have no database, so the Command Center is
  not usable in production. Pages and API routes that query Prisma fail or
  return empty, and the daily integration sync cannot store anything. Don't
  describe it as live until a production database is provisioned.
