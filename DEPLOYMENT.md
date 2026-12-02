# GROWMORE EDTECHNOLOGIES — Deployment & Setup Guide

## 1. Prerequisites
- Node.js 20+ (tested on Node 22.23.5)
- A Supabase project (`https://supabase.com`)
- A GitHub repository & Vercel account

## 2. Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security Notes:**
> - Never commit `.env.local` to Git.
> - Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `NEXT_PUBLIC_` or expose it in client-side code.
> - Never store secrets, passwords, or private keys inside `site_settings` (which is publicly readable for website content).

## 3. Supabase Database, Storage & Auth Configuration
1. **Run SQL Scripts in Order** inside the **Supabase SQL Editor**:
   - `supabase/migrations/0001_initial_schema.sql` — Creates all 15 initial tables, indexes, triggers, role-escalation protection, security helper RPCs, and Row Level Security (RLS) policies.
   - `supabase/migrations/0002_storage_buckets.sql` — Creates `public-assets` (public), `resumes` (private), and `client-documents` (private) buckets with strict path-scoped storage RLS policies.
   - `supabase/migrations/0003_content_migration.sql` — Adds `training_programs` table and extends `internships`, `internship_applications`, `projects`, `jobs`, `job_applications`, and `blog_posts` for the migrated content.
   - `supabase/seed.sql` — Seeds all 15 Services, 11 Internship/Course tracks, 3 Training Programs, 8 Projects, 5 Career roles, 3 Blog articles, and editable `site_settings`.
2. **Verify Auth Security Settings** in **Supabase Dashboard > Authentication**:
   - Keep **Confirm email** enabled under **Providers > Email** (required for verified-email enquiry access).
   - Disable anonymous sign-ins unless explicitly needed.
   - Under **URL Configuration**, add `http://localhost:3000/**` and your production domain `https://your-domain.com/**` to Redirect URLs.

## 4. Safe Initial Admin Provisioning
There is **no public admin registration** route. To provision the first administrator:

1. In **Supabase Dashboard > Authentication > Users**, click **Add User** and create your admin account with a strong email & password (mark **Auto Confirm User**).
2. In **Supabase SQL Editor** (running as `postgres`), promote that user:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE email = 'your-admin@domain.com';
   ```
   *(Browser/API users cannot update `profiles.role` due to the `enforce_profile_role_protection` trigger.)*
3. Sign in at `/admin/login`.

## 5. Provisioning Client Portal Users
1. Create the client's auth user in **Supabase Dashboard > Authentication > Users** (with email confirmed).
2. Optionally set their profile role to `'client'` in SQL Editor or Admin Dashboard (`UPDATE public.profiles SET role = 'client' WHERE email = 'client@company.com';`).
3. In `/admin/dashboard` > **Clients**, create a client record and paste the client's **Auth User UUID** into `user_id`.
4. Assign **Client Projects**, **Project Milestones**, and **Project Documents** using the displayed Client UUID and Project UUID. Confidential files are automatically stored under `<client_uuid>/...` in the private `client-documents` bucket and accessed via short-lived signed URLs.

## 6. Local Verification
```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

To run Playwright E2E tests locally (after `npm run build` and installing browser binaries once):
```bash
npx playwright install chromium
npx playwright test
```

## 7. Deploying to GitHub & Vercel
1. Push the repository to GitHub (`.env.local` is excluded via `.gitignore`).
2. Import the repository into **Vercel**.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` (your production URL) in **Vercel > Project Settings > Environment Variables**.
4. Deploy. Update `NEXT_PUBLIC_SITE_URL` whenever your custom domain changes so `sitemap.xml` and `robots.txt` emit canonical URLs.
