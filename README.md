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
