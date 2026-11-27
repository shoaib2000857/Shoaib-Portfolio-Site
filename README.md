# Shoaib SSM

A Next.js App Router portfolio for Shoaib Sadiq Salehmohamed. The site includes selected engineering work, publications, a public repository archive, and a résumé.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To check a change, run `npm run lint`, `npm run type-check`, and `npm run build`. Use `npm start` to preview the production build.

## Where to edit

| File                                | Content                                                       |
| ----------------------------------- | ------------------------------------------------------------- |
| `app/data/work.ts`                  | Project descriptions, case studies, and verified public links |
| `app/data/site.ts`                  | Contact, research, experience, education, and technologies    |
| `app/data/projectArchive.ts`        | Public repository fields used by the archive                  |
| `app/globals.css`                   | Colour, typography, responsive layouts, and motion            |
| `app/components/ObjectiveField.tsx` | Interactive objective surface beside the Niryukti feature     |

The project catalogue is at `/projects`, with case studies at `/projects/[slug]` and the complete public snapshot at `/projects/archive`. Research and experience have dedicated pages. The résumé link serves the existing public PDF under `public/resume/`.

## Visual sources and components

The default appearance uses charcoal, dusty rose, and archival lunar photography. Instrument Serif sets the name and section titles. Geist Sans sets project titles and reading text. Geist Mono sets dates and figure captions. All three fonts are self-hosted, and motion respects the visitor’s reduced-motion preference. [Instrument Serif](https://github.com/Instrument/instrument-serif) · [Geist](https://vercel.com/font)

- The homepage photograph is William Anders’ _Earthrise_, Apollo 8, December 1968. [NASA Image and Video Library](https://images.nasa.gov/details/as08-14-2383)
- The SARPulse comparison uses HH backscatter layers from the Brahmaputra–Majuli investigation, acquired on July 22 and October 14, 2026. The Niryukti canvas is an illustrative surface. [SARPulse](https://github.com/shoaib2000857/Sarpulse)
- The primary work link adapts Magic UI’s MIT-licensed Interactive Hover Button by Dillion Verma, with credit to Aayush Bharti. The project includes the upstream license in `licenses/magic-ui.txt`. [21st.dev listing](https://preview.21st.dev/%40dillionverma/components/interactive-hover-button) · [Upstream component](https://magicui.design/docs/components/interactive-hover-button)
- The main navigation and catalogue filters use Radix primitives. Icons come from Lucide. [Radix UI](https://www.radix-ui.com/primitives) · [Lucide](https://lucide.dev)

## Repository inventory

Run `node scripts/refresh-public-archive.mjs` with an authenticated GitHub CLI to refresh the archive. The script checks current visibility, includes public personal repositories, and reconciles earlier team projects and GitHub’s public contribution list. It deduplicates by repository ID and writes public metadata to `app/data/public-repositories.json`. Major private projects have manually edited case studies and explicit source visibility in `app/data/work.ts`.
