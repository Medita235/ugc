# AdFoundry — Find It. Film It. Ship It.

AI-powered platform for e-commerce dropshippers combining product research, AI UGC video generation, and one-click Shopify store building.

## Tech Stack

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS + shadcn/ui
- **Database:** PostgreSQL (Neon) + Prisma ORM
- **Auth:** Clerk
- **Payments:** Stripe
- **Video Generation:** Fal.ai + ElevenLabs
- **Hosting:** Vercel + AWS S3

## Getting Started

```bash
npm install
npx prisma generate
npm run dev
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npx prisma generate` | Regenerate Prisma client |
| `npx prisma db push` | Push schema to database |

## Environment Variables

Copy `.env.example` to `.env` and fill in:

- `DATABASE_URL` — PostgreSQL connection string
- Clerk keys — Auth configuration
- Stripe keys — Payment processing
- Fal.ai / ElevenLabs keys — AI video generation
- Crawlbase / Bright Data keys — Product scraping

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    dashboard/            # Protected dashboard pages
      research/           # Product research
      videos/             # AI video generation
      stores/             # Store builder
      analytics/          # Performance analytics
      settings/           # Account settings
    api/                  # API routes
    pricing/              # Pricing page
    sign-in/              # Auth pages
    sign-up/
  components/
    ui/                   # shadcn UI primitives
    landing/              # Marketing site sections
    dashboard/            # Dashboard layout
  lib/
    db.ts                 # Prisma client
    stripe.ts             # Stripe configuration
    constants.ts          # App constants
    utils.ts              # Utility functions
prisma/
  schema.prisma           # Database schema
```
