# Fahimeh Reshadati — Portfolio

Personal portfolio for Fahimeh Reshadati, Front-End Developer and Software Engineer.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Edit content

Site facts and contact details live in `data/portfolio.ts`. English and Persian copy live in `data/content.ts`.

The site defaults to English and a dark theme. Visitors can switch to Persian and a mild light theme.

The phone number is stored in `data/portfolio.ts` and stays hidden while `showPhone` is `false`. The contact form opens the visitor’s email app; it does not send mail from the website. Replace `public/Fahimeh-Reshadati-CV.pdf` if you have a fuller CV, and update the site URL in `app/sitemap.ts` if a domain is available.

## Design system

See `DESIGN.md` for colors, type, spacing, and component notes.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The printable CV page is at [http://localhost:3000/cv](http://localhost:3000/cv).
