# saas-mvp

Skeleton SaaS application. Stack: Next.js 16 + TypeScript + Prisma + PostgreSQL (Supabase) + Vercel.

## Getting started

```bash
cp .env.example .env
# fill in your DATABASE_URL and Supabase keys
npm install
npm run dev
```

## Stack

| Component    | Choice                  |
|--------------|-------------------------|
| Framework    | Next.js 16 (App Router) |
| Language     | TypeScript              |
| Database     | PostgreSQL (Supabase)   |
| ORM          | Prisma 7                |
| Auth         | Supabase Auth           |
| Hosting      | Vercel                  |
| CI/CD        | GitHub Actions          |

## Key endpoints

- `GET /` — home page
- `GET /api/health` — health check (`{ status: "ok", timestamp }`)

## CI

GitHub Actions runs on every push and PR to `main`:
- `tsc --noEmit` (type check)
- `eslint` (lint)
- `next build` (build)

## Database

Prisma schema lives in `prisma/schema.prisma`. To apply migrations:

```bash
npx prisma migrate dev   # local dev
npx prisma migrate deploy  # production
```
