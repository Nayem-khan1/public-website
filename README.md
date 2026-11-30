# Astronomy Pathshala

A bilingual Next.js LMS portfolio demo with a public course catalog, blog, events, and a student dashboard. Course content and curriculum come from the LMS seed data in `data/demo-catalog.json`.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Student demo

Open `/login` and use the prefilled demo credentials.

- Email `student1@astronomypathshala.com`
- Password `Student@123`

Demo enrollment, lesson progress, and profile changes are stored in the current browser. Checkout simulates enrollment. The included certificate is a display sample.

## Deploy on Vercel

Import this repository and select the Next.js framework preset. If importing a parent repository that tracks this folder, set the root directory to `public-website`. The build command is `npm run build`.

The demo uses local data and needs no backend credentials. Set `NEXT_PUBLIC_SITE_URL` to the canonical URL if using a custom domain. Vercel's deployment URL is used by default.
