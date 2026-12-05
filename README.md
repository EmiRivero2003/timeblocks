
# TimeBlocks

**Own your time. Build your future.**

TimeBlocks is a visual schedule organizer for students and professionals. It helps users plan activities in a personal agenda, organize them by color-coded categories, and review their daily workload.

## Live Application

- Production: https://timeblocks-phi.vercel.app/
- Repository: https://github.com/EmiRivero2003/timeblocks

## Team

- Emiliano Rivero — Group 17, Team Leader and Developer.

The final project was completed individually with the instructor's permission.

## MVP Features

- Email/password registration, sign-in, and sign-out with Supabase Auth.
- Protected dashboard, calendar, and category management pages.
- Complete CRUD operations for schedule blocks and categories.
- Dynamic dashboard with daily schedule statistics.
- Color-coded activity categories.
- Daily planned hours calculation.
- User-specific data isolation using PostgreSQL Row Level Security.
- Responsive design and consistent visual branding.
- Loading, error, and empty states.
- Public landing page.

## Technology Stack

- Next.js 16 — App Router
- React
- TypeScript
- Tailwind CSS
- Supabase Auth
- PostgreSQL
- Zod
- ESLint
- Prettier
- Vercel
- Git and GitHub

## Architecture

Client components call Next.js Route Handlers, which validate requests using Zod and operate on Supabase through the authenticated server client.

Server-side page checks and the session proxy protect private pages. PostgreSQL Row Level Security ensures that users can only access and manage their own records.

The application uses reusable UI components to maintain consistent styling, behavior, and accessibility across multiple pages.

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/EmiRivero2003/timeblocks.git
   cd timeblocks
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Create or open a Supabase project.

4. Run `supabase/schema.sql` in the Supabase SQL Editor. Inspect existing tables before applying the script if they have a different schema.

5. Create a `.env.local` file with the following variables:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
   ```

   Never commit environment files containing credentials.

6. Configure the Supabase Auth Site URL and allowed redirect URLs.

7. Start the development server:

   ```bash
   npm run dev
   ```

8. Open http://localhost:3000.

## Code Quality

Format the source code:

```bash
npx prettier --write app components lib
```

Run ESLint:

```bash
npx eslint app components lib proxy.ts
```

Create a production build:

```bash
npm run build
```

## Deployment

TimeBlocks is deployed on Vercel.

1. Import the GitHub repository into Vercel.
2. Select the `main` production branch.
3. Select the Next.js framework preset.
4. Configure the required Supabase environment variables.
5. Deploy the application.
6. Update the Supabase Auth Site URL and allowed redirect URLs.
7. Verify authentication and database operations in production.

Production URL:

https://timeblocks-phi.vercel.app/

## Application Pages

| Path | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/login` | User authentication |
| `/register` | User registration |
| `/dashboard` | Daily schedule and statistics |
| `/calendar` | Agenda and schedule block management |
| `/categories` | Category management |

## Database Models

### Categories

Stores personalized activity categories.

- Unique identifier
- User identifier
- Category name
- Hexadecimal color
- Creation timestamp

### Schedule Blocks

Stores scheduled user activities.

- Unique identifier
- User identifier
- Category identifier
- Title
- Description
- Start time
- End time
- Creation timestamp

Both models support Create, Read, Update, and Delete operations.

## API Documentation

Both `/api/categories` and `/api/blocks` require an authenticated user. All records are scoped to the signed-in user.

### Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/categories` | GET | List categories |
| `/api/categories` | POST | Create a category |
| `/api/categories?id=<uuid>` | PATCH | Update a category |
| `/api/categories?id=<uuid>` | DELETE | Delete a category |
| `/api/blocks` | GET | List schedule blocks |
| `/api/blocks` | POST | Create a schedule block |
| `/api/blocks?id=<uuid>` | PATCH | Update a schedule block |
| `/api/blocks?id=<uuid>` | DELETE | Delete a schedule block |

### Category Request Fields

- `name`: Category name.
- `color`: Hexadecimal RGB color.

### Schedule Block Request Fields

- `title`: Activity title.
- `description`: Activity description.
- `category_id`: Category UUID or null.
- `start_time`: ISO 8601 timestamp.
- `end_time`: ISO 8601 timestamp.

The end time must follow the start time.

Deleting a category leaves its associated schedule blocks uncategorized.

Errors return JSON with an `error` message and an appropriate HTTP status.

## Design System

TimeBlocks uses a consistent dark visual identity with slate backgrounds, blue interactive elements, and high-contrast light text.

### Design Principles

- Consistent typography and spacing.
- Responsive layouts for desktop and mobile.
- Accessible form labels.
- Visible keyboard focus indicators.
- Clear active navigation states.
- Reusable UI components.
- Meaningful loading and empty states.
- Color-coded categories accompanied by readable text.

## Final Testing and Quality Assurance

| Test | Result |
| --- | --- |
| ESLint | 0 errors, 0 warnings |
| TypeScript validation | Passed |
| Production build | Successful |
| Vercel deployment | Successful |
| Production sign-in | Passed |
| Sign-out | Passed |
| Protected route verification | Passed |
| Category CRUD | Passed in local testing |
| Schedule block CRUD | Passed in local testing |
| Dynamic dashboard | Verified |
| Demo account | Verified in production |

## Lighthouse Mobile Results

The production landing page was audited using Chrome Lighthouse in mobile mode.

| Category | Score |
| --- | ---: |
| Performance | 99/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

Accessibility, Best Practices, and SEO were the strongest categories, each achieving a perfect score of 100, while Performance was the lowest-scoring category with an excellent score of 99.

## CSS Overview

The initial production landing page audit identified a contrast ratio of 6.83:1 on primary buttons.

The button background colors were darkened to improve contrast and address the WCAG AAA contrast issue.

A subsequent CSS Overview audit of the updated production landing page detected no contrast issues.

## Demo Access

A dedicated demonstration account has been created and tested for the instructor.

Login credentials are provided privately through the Canvas submission and are not stored in this public repository.

### Suggested Demo Walkthrough

1. Open the production application.
2. Sign in using the provided demonstration account.
3. Review the dashboard and daily schedule.
4. Navigate to Categories.
5. Create, edit, and delete a category.
6. Navigate to Calendar.
7. Create, edit, and delete a schedule block.
8. Return to the dashboard to review updated statistics.
9. Sign out.

## Development Workflow

The project uses GitHub feature branches, descriptive commits, and Pull Requests to organize development.

The final release includes authentication, database integration, CRUD functionality, dashboard development, accessibility improvements, and production deployment.

## Known Issues and Future Improvements

- The current calendar uses an agenda-style layout rather than a full weekly or monthly calendar grid.
- Recurring schedule blocks are planned for a future release.
- Notifications and reminders are future improvements.
- External calendar integrations are not currently implemented.
- Planned hours include overlapping schedule blocks.
- Password recovery requires additional configuration and testing.
- Public registration email confirmation requires further verification.
- Supabase Auth is used instead of Auth.js v5 or Clerk. Course acceptance of this alternative has not been confirmed.
- The dashboard displays activities for the current day. Previously scheduled activities remain available in Calendar.
- Additional accessibility testing across authenticated pages remains an opportunity for improvement.

---

**TimeBlocks — Own your time. Build your future.**

WDD430 Final Project — December 2026.
