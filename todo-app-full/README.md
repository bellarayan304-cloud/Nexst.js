# Full-Stack Todo App — 5-Day Project

This project uses one selected stack so you can build without switching tools halfway through.

## Selected technologies

- Next.js 15 App Router + TypeScript
- Tailwind CSS 4
- Better Auth (email/password credentials)
- Prisma ORM + PostgreSQL
- Next.js Route Handlers for task CRUD
- Optional OpenAI task suggestions
- Vercel deployment target

## Before running

You need Node.js and a PostgreSQL database (for example Neon or Supabase PostgreSQL).

1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` to your PostgreSQL connection string.
3. Set `BETTER_AUTH_SECRET` to a long random secret (at least 32 characters).
4. Keep `BETTER_AUTH_URL=http://localhost:3000` for local development.
5. Optional: add `OPENAI_API_KEY` to enable AI suggestions.

## Install and run

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open http://localhost:3000.

## Pages

- `/` — Home
- `/login` — Sign in
- `/register` — Create account
- `/dashboard` — Protected task dashboard

## API endpoints

- `GET /api/tasks` — list the signed-in user's tasks
- `POST /api/tasks` — create a task
- `GET /api/tasks/[id]` — get one of the signed-in user's tasks
- `PUT /api/tasks/[id]` — update title, description, or status
- `DELETE /api/tasks/[id]` — delete one of the signed-in user's tasks
- `/api/auth/[...all]` — Better Auth endpoints
- `POST /api/ai/suggest` — optional AI task suggestions (requires `OPENAI_API_KEY`)

Every task endpoint checks the session and scopes database operations to the current user.

## Five-day learning plan

### Day 1 — Setup + Authentication
Project setup, pages, forms, Better Auth email/password registration and login.

### Day 2 — Database + ORM
Prisma schema includes User, Session, Account, Verification and Task models. Task belongs to one User.

### Day 3 — API + CRUD
Task API supports GET, POST, GET by id, PUT and DELETE. Dashboard connects to these endpoints.

### Day 4 — Integration + advanced feature
Protected dashboard and user-specific API access are included. Optional AI task suggestions are implemented; add `OPENAI_API_KEY` to enable them.

### Day 5 — Polish + deployment
Basic responsive layout, form validation, loading/error states and production build script are included. For Vercel, add the same environment variables in Project Settings, use a hosted PostgreSQL database, and deploy from your Git repository.

## Important notes

- This is a learning starter, not a security-audited production application.
- Email/password authentication is enabled. Email verification, magic links and Google/GitHub OAuth are not configured.
- AI suggestions require a paid/valid OpenAI API key and may incur API charges.
- Before public production use, add rate limiting, stronger monitoring, automated tests, and review Better Auth/Prisma deployment guidance for the exact package versions you install.
