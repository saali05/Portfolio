# Muhammad Salim M K — Developer Portfolio

Multi-page personal portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Router**, **Framer Motion**, **Lucide Icons**, and a **Vercel Serverless Function** (`/api/contact`) for reliable form delivery on Vercel.

## Pages & Routes

- `/` — Home (full-bleed hero, tech highlights, featured projects, experience snapshot, CTA)
- `/about` — About Me, strengths, career goals, languages, education timeline
- `/projects` — Interactive 6-project gallery with category filters
- `/projects/:slug` — Detailed case study pages with architecture flows, DB/API/auth details, screenshots, and honest attribution
- `/experience` — Mentored internship timeline with certificate previews & PDF downloads
- `/education` — BCA (highest completed qualification, UAE MoFA attested) and neutral education history line, plus internship certificates
- `/skills` — 8-category skills dashboard with honest tier labels (no fake percentages)
- `/resume` — Interactive Resume view + downloadable PDF Resume
- `/contact` — Working contact form (Web3Forms / Vercel `/api/contact`), direct clickable phone & WhatsApp links, copyable email, social links

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run build
npx tsc -p tsconfig.api.json --noEmit
```

## Deploying to Vercel (with Working Contact Form)

1. Push this repository to GitHub and import it into [Vercel](https://vercel.com).
2. Framework preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Add **one** of the following environment variables in **Vercel → Project Settings → Environment Variables** so `/api/contact` sends real emails to `salimalsafa8@gmail.com`:
   - **Recommended (fastest — Web3Forms free tier):** Get a free access key at [web3forms.com](https://web3forms.com) registered to `salimalsafa8@gmail.com` and set (with the `VITE_` prefix, because Web3Forms blocks server-side proxy calls on free plans):
     ```env
     VITE_WEB3FORMS_ACCESS_KEY=your-key-here
     ```
   - **Alternative (Resend server-side via `/api/contact`):** Set:
     ```env
     RESEND_API_KEY=re_xxxxxxxxx
     CONTACT_TO_EMAIL=salimalsafa8@gmail.com
     ```
4. Redeploy once the environment variable is added. `vercel.json` handles SPA routing for all sub-routes while preserving `/api/*`.

## Notes

- All project descriptions, stacks, and timelines match the verified GitHub repositories and uploaded documents.
- Replace `public/assets/hero-spidergwen.webp` or `public/assets/profile-workspace.webp` anytime to swap imagery without touching code.
- Replace `public/assets/resume/Muhammad_Salim_MK_Resume.pdf` whenever updating your resume.
