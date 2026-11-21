# Rahba Center — Website

Bilingual (Arabic / English) website for **Rahba Center**, a women's training & production center in Tangier.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · lucide-react.

## Run

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /ar or /en from the browser language
npm run build && npm start
```

## Pages

| URL | Page |
|---|---|
| `/ar`, `/en` | Home (hero, obstacles, pathway, how it works, categories, featured trainings, production/community/entrepreneurship, team, comparison, prices, FAQ, CTA) |
| `/[lang]/trainings` | All trainings, filter by category (`?category=fashion`) |
| `/[lang]/trainings/[slug]` | Training details + sticky registration card |
| `/[lang]/register` | Registration form (`?training=<slug>` preselects the training) |
| `/[lang]/contact` | Address, phone, email, WhatsApp, Instagram, map |

## Where to edit content

- **Trainings, trainers, prices** → `src/lib/trainings.ts` (both languages side by side).
  Durations, schedules and module lists are drafts — search for `TO CONFIRM`.
- **All page text** → `src/lib/dictionaries/en.ts` and `ar.ts`.
- **Phone, WhatsApp, email, address, Instagram** → `src/lib/site.ts`.
- **Colors & fonts** → `src/app/globals.css` (`@theme`) and `src/app/[lang]/layout.tsx`.

## Photos

Trainings currently use illustrated placeholders (`src/components/TrainingVisual.tsx`).
To use real photos from Instagram, add files in `public/images/trainings/<slug>.jpg` and render them with `next/image` inside `TrainingVisual`.

## Registrations

The form (`src/app/actions/register.ts`) validates the data and appends it to `data/registrations.json`,
then offers the visitor a prefilled WhatsApp message to the center.

`data/registrations.json` only works on a server with a persistent disk (a VPS). On Vercel/serverless hosting,
replace `saveRegistration()` with a database (Supabase / Neon), a Google Sheet, or an email (Resend).
