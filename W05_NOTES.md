# W05 TimeBlocks - progress and review

## Implemented
- Email/password registration, login, and logout through Supabase Auth
- Cookie-backed server sessions, refreshed through Next.js 16 `proxy.ts`
- Private `/calendar` page, verified on the server with `getClaims()`
- Input validation and accessible form feedback
- Route-specific metadata for login, registration, and calendar
- Global title template, description, metadataBase, OG and Twitter metadata
- Favicon and 1200x630 Open Graph image

## Dependencies/configuration still required
- `npm install @supabase/supabase-js @supabase/ssr zod`
- Supabase project URL and publishable key in `.env.local` and Vercel production environment
- Confirm Auth URL configuration / email confirmation in Supabase Dashboard
- Run lint, build and local login/register/logout tests (not yet verified)

## Carryover to W06
- Issue #2: Database migrations and Row Level Security for user-owned records
- Issue #4: Category API and management UI
- Issue #5: Schedule block API with ownership checks
- Issue #6: Weekly calendar and editable block forms
- Issue #7: Daily/monthly views, if time allows
- Issue #8: Recurrence rules, if time allows

## PR description (copy into GitHub)
**W05: Integrate Supabase Auth and SEO metadata**

Addresses initial integration for #3; metadata tasks for W05. Supports future work in #2, #4, #5, #6.

Completed: login/register/signout, protected workspace, cookie session refresh, route metadata, favicon and social preview.
Known gaps: Supabase secrets must be configured, email verification settings tested; no persisted calendar blocks or categories yet. These remain Week 06 work.
Testing to record: npm run lint, npm run build, manual login/logout, private-page access in incognito.

Leave this PR OPEN for code review, do not merge before reviewing.
