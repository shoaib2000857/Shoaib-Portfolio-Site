# Shoaib SSM

A Next.js App Router portfolio for Shoaib Sadiq Salehmohamed. The site includes selected engineering work, publications, a public repository archive, and a résumé.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To check a change, run `npm run lint`, `npm run type-check`, and `npm run build`. Use `npm start` to preview the production build.

## Where to edit

| File | Content |
| --- | --- |
| `app/data/work.ts` | Project descriptions, case studies, and verified public links |
| `app/data/site.ts` | Contact, research, experience, education, and technologies |
| `app/data/projectArchive.ts` | Public repository fields used by the archive |
| `app/globals.css` | Colour, typography, responsive layouts, and motion |
| `app/components/ObjectiveField.tsx` | Interactive illustrative surface on the homepage |

The project catalogue is at `/projects`, with case studies at `/projects/[slug]` and the complete public snapshot at `/projects/archive`. Research and experience have dedicated pages. The résumé link serves the existing public PDF under `public/resume/`.

The palette uses paper and forest in light mode and graphite and sage in dark mode. Source Serif 4, Geist, and Geist Mono are self-hosted via Fontsource. The theme switch uses next-themes and motion uses CSS, the Web Animations API, and Canvas. The surfaces and geometric covers are original illustrations. Add project screenshots or research figures only when verified public assets are available.

The homepage builds without third-party requests. About links to LeetCode with a recorded contest rating. The archive accepts rows marked public and sends only repository names, GitHub links, ownership, language, year, and fork status to the browser.
