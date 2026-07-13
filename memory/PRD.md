# AM Group of Education — Product Requirements

## Original Problem
Premium multi-page educational website for "AM Group of Education" (Brown & White theme).
Iteration 2: uploaded logo used everywhere; hero enlarged; only 2 stats (10,000+ students, 100+ courses); Testimonials/Faculty/Gallery removed; Contact simplified with SMTP support; About gets a premium Founder section for Arif Mulani (CEO).

## Stack
React 19 + React Router 7 + Tailwind 3 + FastAPI + MongoDB. Fonts: Poppins + Playfair Display. Icons: Font Awesome. Animations: AOS + react-countup + custom CSS.

## Pages (6)
- `/`  Home — Hero (logo + big heading), Stats-after-hero, Spoken English highlight, Why Choose Us (8), CTA
- `/courses` — Classes 1–10 (SSC/CBSE/ICSE + English/Maths/Science), Classes 11–12 (separate), Competitive (NEET, JEE, 11/12 Sci), UPSC + MPSC, 9 Govt Exams
- `/languages` — 7 language cards
- `/it-courses` — 6 programming cards
- `/about` — Story + stats + **Founder Arif Mulani** + premium quote
- `/contact` — Phone/Email cards + WhatsApp CTA + form (with Subject field)

## Backend (`/app/backend/server.py`)
- `GET /api/` — health + `smtp_configured`
- `POST /api/contact` — persists to Mongo; if SMTP configured, sends email via BackgroundTasks
- `GET /api/contact` — list of enquiries
- `POST /api/enroll` / `GET /api/enroll`
- `POST /api/status` / `GET /api/status` (existing)

## SMTP (deployment-ready but currently OFF)
The backend has a full SMTP helper (`send_contact_email`). To enable emails to `arifmulani5518@gmail.com` post-deployment, add to `/app/backend/.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<sender-account@gmail.com>
SMTP_PASSWORD=<app-password>
SMTP_TO=arifmulani5518@gmail.com
SMTP_FROM=<optional-from-header>
```
Without these vars the backend still saves the enquiry to Mongo and returns 200 — nothing breaks.

## Assets
- `/app/frontend/public/brand/logo.jpg` — official AM logo
- `/app/frontend/public/brand/founder.jpg` — Arif Mulani portrait

## Implemented
- 2025-XX: Iter 1 — full 9-page site, contact form, MongoDB storage.
- 2025-XX: Iter 2 — logo integration everywhere; hero enlarged + logo beside title; new stats section (10k/100+); removed Testimonials/Faculty/Gallery routes & pages; Contact simplified (phone/email only, subject field, SMTP-ready backend); Courses restructured (SSC/CBSE/ICSE + subjects, 11-12 split); About Founder section with premium quote.

## Backlog (P1)
- Enable SMTP in production `.env` and validate email delivery.
- Add admin dashboard route (protected) to view submitted enquiries.
- Add sitemap.xml + robots.txt for SEO.

## Backlog (P2)
- Analytics (PostHog is already loaded via index.html).
- Multi-language toggle (Marathi/English).
- Payment integration for direct enrollment fees.
