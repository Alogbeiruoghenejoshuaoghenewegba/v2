# LinkUp V2

Next.js 15 + React 19 + TypeScript + Tailwind CSS + Framer Motion + Prisma + Supabase.

## Status

**Phase 1 — Public Website & Foundation: done.**
Landing page, About, Mission, Features, Testimonials, FAQ, Contact (real, persisted to DB),
Privacy, Terms, Auth (signup/login/forgot-password/email verification via Supabase), protected
Dashboard, custom 404.

**Phase 2 — Community & AI Companion: done.**
- AI Companion (`/chat`) — real OpenAI streaming, persisted history, session restore, timestamps, typing indicator.
- Community (`/community`, `/community/[slug]`) — real rooms (seeded), join, posts, comments, likes.
- Notifications — real, created on likes/comments, bell dropdown with unread count.
- Profile (`/profile`) — real avatar upload (Supabase Storage) and bio/nickname editing.

**Phase 3 (Wellness) and Phase 4 (Admin/Production) — not built yet.** Rather than stub them
out, they're simply not present. Say the word to continue with either.

## Setup

```bash
npm install
cp .env.local.example .env.local   # fill in Supabase + OpenAI keys
npx prisma migrate dev --name init
npm run prisma:seed
```

In the Supabase SQL Editor, run `supabase/storage-setup.sql` for avatar uploads to work.

Add to Supabase → Authentication → URL Configuration → Redirect URLs:
`http://localhost:3000/auth/callback`

```bash
npm run dev
```

## Honest verification note

I have no network access in this sandbox — I cannot run `npm install`, `npm run build`, or
`prisma generate` here. Every file (51 TS/TSX files as of Phase 2) has been checked with a real
TypeScript/JSX syntax parser (0 errors), and the Prisma schema has been checked with a custom
validator against every field/relation/index (0 inconsistencies, 11 models, 2 enums). That is
real static verification — it is not the same as an executed build. Your first `npm run build`
is still the real test.
