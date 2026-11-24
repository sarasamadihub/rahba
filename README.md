# Rahba Center — Website

Bilingual (Arabic / English) website for **Rahba Center**, a women's training & production center in Tangier.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · React Hook Form + Zod · Embla · lucide-react.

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
- **Colors & fonts** → `src/app/globals.css` (`@theme`, bronze `--color-brand` from the logo) and `src/app/[lang]/layout.tsx` (Alexandria + Urbanist).

## Code structure

- `src/components/layout` — header, footer, floating WhatsApp, inner-page hero
- `src/components/sections` — one file per homepage section
- `src/components/visuals` — custom illustrations (hero floating cards, bento category visuals, journey timeline, impact cycle, gallery + lightbox, registration previews)
- `src/components/catalog` — training card, cover visual, category filter
- `src/components/forms` — registration form (RHF + Zod, schema in `src/lib/validation.ts`)
- `src/components/motion` — `Reveal` / `Float` (respect `prefers-reduced-motion`)

## Photos

Real workshop photos live in `public/images/rahba` and are declared in `src/lib/photos.ts`.
Trainings without a photo (`photo` in `trainings.ts`) show a branded illustration (`src/components/catalog/TrainingVisual.tsx`).
There are no photos yet for beauty, hairdressing, embroidery, accessories, languages or academic support — add them to `photos.ts` and set `photo` on the training.

## Registrations

The form validates on the client (React Hook Form + Zod) and then calls the server action
`src/app/actions/register.ts`, which re-validates and appends the record to `data/registrations.json`.
A "registration received" message is shown only when the server saved it; if saving fails, the visitor is
told to send the prefilled WhatsApp message instead (no fake success).

`data/registrations.json` only works on a server with a persistent disk (a VPS). On Vercel/serverless hosting,
replace `saveRegistration()` with a database (Supabase / Neon), a Google Sheet, or an email (Resend).
**Until that is done, registrations on the Vercel deployment only reach the center through WhatsApp.**

## SEO

`/sitemap.xml`, `/robots.txt`, canonical + hreflang per page, and JSON-LD (`EducationalOrganization`,
`Course` on each training page, `FAQPage` on the home page).
