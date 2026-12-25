# Raghvendra Portfolio

Cinematic portfolio website with a secure admin panel. Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and SQLite.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin panel

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Sign in with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values from `.env.local`

Change this password after the first login from **Admin → Security**.

From the admin panel you can update profile details, SEO, projects, skills, experience, education, and contact messages.

## Notes

- Copy `.env.example` to `.env.local` before deploying, and replace `SESSION_PASSWORD` plus the admin password.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain for correct sitemap, canonical, and Open Graph URLs.
- Portfolio content is stored in `data/portfolio.db`. Uploaded images go to `public/uploads`.
