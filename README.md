# ABODI MAIDAN

منصة ميدان عبودي لإنشاء نماذج مواقع تجريبية واختبار واجهات وتجارب الويب.

## Tech stack
- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4

## Requirements
- Node.js 20.9 or newer
- npm

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Quality checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Current scope
The first milestone establishes the Arabic RTL application shell and product landing page. AI generation, the visual editor, authentication, project isolation, runtime orchestration, and billing are separate milestones.

## Environment
See `.env.example`. Never commit real secrets.

## PostgreSQL setup

Set `DATABASE_URL` in the hosting environment (Render) and in `.env.local` for local development. Use the Neon connection string with SSL enabled. Never paste the connection string into source files or logs.

### Verify connectivity

After deployment, request `/api/health/database`. A successful response confirms that the application can execute `SELECT 1` against PostgreSQL. The endpoint returns only a generic status and does not expose connection details.

### Apply the initial schema

Run `npm run db:migrate` in a trusted environment where `DATABASE_URL` is configured. The migration creates the `users` and `sessions` tables and records its version in `schema_migrations`. The migration is idempotent and does not create users or enable authentication by itself.
