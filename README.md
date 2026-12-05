# TimeBlocks

TimeBlocks is a visual schedule organizer for students and professionals. It helps users plan activities in a personal agenda, organize them by color-coded categories, and review their daily workload.

## Team

- Emiliano Rivero — Group 17, Team Leader and Developer

## MVP features

- Email/password registration, sign-in and sign-out with Supabase Auth.
- Protected dashboard, calendar (agenda-style) and category management pages.
- Create, read, update and delete schedule blocks and categories.
- Daily schedule overview with planned hours and category count.
- User-specific data isolation using PostgreSQL row-level security.

## Stack and architecture

Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth and PostgreSQL, ESLint and Prettier. Client components call Next.js Route Handlers, which validate requests using Zod and operate on Supabase through the authenticated server client. Server-side page checks and the session proxy protect private pages.

## Local setup

1. Clone this repository and run `npm ci`.
2. Create or open a Supabase project and run `supabase/schema.sql` in SQL Editor. If existing tables have a different schema, inspect them before applying the script.
3. Create `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`). Never commit this file.
4. Set the Supabase Auth Site URL and allowed redirect URLs for the environment. Configure email confirmation as appropriate.
5. Run `npm run dev` and open `http://localhost:3000`. Register or sign in using a test account.
6. Run `npm run build` before deploying. Run `npx prettier --write` on changed source files and `npx eslint` to check formatting and lint issues.

## Deployment

Import the repository into Vercel, select the production branch, add the same Supabase environment variables, and deploy. Update the Supabase Auth Site URL and allowed redirect URLs to match the deployed application. Verify sign-in and CRUD on the production URL before submission.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Public introduction |
| `/login`, `/register` | Authentication |
| `/dashboard` | Daily schedule summary |
| `/calendar` | Agenda and block management |
| `/categories` | Category management |

## API

Both `/api/categories` and `/api/blocks` require an authenticated user. All records are scoped to the signed-in user.

| Method | Request | Purpose |
| --- | --- | --- |
| GET | Endpoint | List records |
| POST | JSON body | Create a record |
| PATCH | `?id=<uuid>` and JSON body | Update editable fields |
| DELETE | `?id=<uuid>` | Delete a record |

Category JSON: `name`, `color` (hex RGB). Block JSON: `title`, `description`, `category_id` (UUID or null), `start_time`, `end_time` (ISO 8601 timestamps with timezone). End time must follow start time. Deleting a category leaves its blocks uncategorized. Errors return JSON with an `error` message and appropriate HTTP status.

## Design

Dark slate backgrounds, blue interactive elements, high-contrast light text, responsive cards and labeled forms. The shared navigation, shell, buttons, cards, page headers, empty states and status messages keep the UI consistent. Category colors are decorative markers accompanied by readable text.

## Known issues and opportunities

- The MVP provides an agenda instead of a full month/week grid. Recurrence, notifications, and calendar integrations are future improvements.
- Planned hours include overlaps between blocks.
- Password recovery is not part of the verified MVP; do not expose an unfinished recovery link.
- Supabase Auth is used rather than Auth.js v5 or Clerk; course acceptance needs confirmation.
- Production testing, Lighthouse mobile scores and CSS Overview findings must be recorded after deployment; no scores are claimed here.
