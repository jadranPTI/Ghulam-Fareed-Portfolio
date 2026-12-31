# Ghulam Fareed, portfolio

Built with Next.js (App Router) and TypeScript.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

## Edit the content

- `data/site.ts`: your details, services, skills, milestones and testimonials
- `data/projects.ts`: projects, in priority order
- `components/Mockup.tsx`: the project mockups
- `public/ghulam-fareed-hero.jpg`: the portrait used in the hero and share image
- `public/ghulam-fareed.png`: the same portrait with a transparent background (spare)
- `public/*-cv.pdf`: the resumes visitors can download

## Before you publish

Set `NEXT_PUBLIC_SITE_URL` to your real address (see `.env.example`). Canonical links, the sitemap and social previews use it.
