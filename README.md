# Babalola Boluwatife Joel — Portfolio

A production-ready full stack developer portfolio built with Next.js 15 (App
Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and a
Node.js/Prisma/PostgreSQL backend for the contact form.

## Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, CSS custom properties for theming
- **Animation:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Database:** PostgreSQL + Prisma ORM (contact message persistence)
- **Email:** Resend (contact form delivery)
- **Deployment:** Vercel-ready, plus Docker/Docker Compose

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Prisma). Optional — the contact form still emails without it, it just won't persist a copy. |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) for sending contact form emails. |
| `CONTACT_TO_EMAIL` | Inbox that should receive contact form submissions. |
| `CONTACT_FROM_EMAIL` | Verified "from" address/display name in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for metadata, sitemap, and Open Graph images. |

### Database

```bash
npx prisma db push   # sync the schema in prisma/schema.prisma to your database
npx prisma studio    # optional: browse data locally
```

## Project structure

```
src/
  app/                 # App Router pages, layout, metadata routes, API routes
    api/contact/        # Zod-validated contact form endpoint (Resend + Prisma)
  components/
    layout/             # Navbar, Footer
    sections/            # Hero, About, Projects, Services, Resume, Contact, etc.
    shared/              # Cross-cutting UI: splash screen, command palette, theme toggle…
    ui/                  # Design-system primitives (Button, Card, Badge, Label)
  data/                 # Content: projects, skills, resume, testimonials
  lib/                  # Utilities, site config, validation schemas, Prisma client
prisma/schema.prisma    # Database schema
```

## Already filled in

- Name, role (Full Stack Developer • Professional Video Editor • Content
  Creator), email, WhatsApp, location and LinkedIn — `src/lib/site-config.ts`.
- Experience, education (EKSU, MALhub) and the NIYA certificate —
  `src/data/resume.ts`.
- Skills — `src/data/skills.ts`. Services — `src/data/services.ts`.
- Five real projects — `src/data/projects.ts`.
- Portrait photo — `public/images/boluwatife-portrait.jpg`.

## To add later (everything below stays hidden until you add it)

- [ ] **CV:** save it as `public/resume.pdf`, then set `resumeUrl: "/resume.pdf"`
      in `src/lib/site-config.ts`. The "CV" and "Download CV" buttons appear.
- [ ] **GitHub / YouTube:** fill in `links.github` / `links.youtube` in
      `src/lib/site-config.ts`. The icons appear in the Contact section.
- [ ] **Project links:** in `src/data/projects.ts`, add `demo: "https://..."`
      (and/or `github`) and change `status` to `"live"`. A "Live demo" button
      appears.
- [ ] **Project screenshots:** replace the coloured placeholders in
      `src/components/sections/project-thumb.tsx` with real images.
- [ ] **Database skill:** add it to `src/data/skills.ts` once you've used one
      (e.g. MongoDB).
- [ ] **Testimonials / blog / GitHub graph:** these sections are switched off
      in `src/app/page.tsx`. Put real client quotes in
      `src/data/testimonials.ts` before switching Testimonials back on.

## Deployment

### Vercel

Push to GitHub and import the repo in Vercel. Add the environment variables
above in the project settings. `output: "standalone"` in `next.config.ts` is
safe to leave in place for Vercel deployments.

### Docker

```bash
docker compose up --build
```

This starts the app on `:3000` alongside a local PostgreSQL instance. Set
`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in your shell
or a `.env` file before running — `docker-compose.yml` reads them through.

## Verified build

This project was type-checked (`tsc --noEmit`) and built (`next build`)
successfully end-to-end before delivery — 8 routes compiled, static pages
prerendered, first-load JS ~204 kB for the homepage. The only step that
can't run in a network-restricted sandbox is `prisma generate`, since it
fetches a query-engine binary from `binaries.prisma.sh`; that step runs
normally in a regular dev machine, CI, or on Vercel and is already wired up
as a `postinstall` script.

## Performance & accessibility notes

- Fonts are self-hosted via `@fontsource` (no runtime Google Fonts request).
- All interactive elements have visible focus states and respect
  `prefers-reduced-motion`.
- Metadata, Open Graph image, `robots.ts`, and `sitemap.ts` are wired up via
  Next.js's native metadata APIs — no third-party SEO package needed.
- Run `npm run build && npx serve .next/standalone` (or `npm start`) and audit
  with Lighthouse before shipping; swap the gradient project thumbnails for
  optimized real images (`next/image`) for the biggest additional win.
