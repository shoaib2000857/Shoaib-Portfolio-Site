# Shoaib SSM

A Next.js App Router portfolio for Shoaib Sadiq Salehmohamed. The homepage pairs a pixel-art workstation with a small interactive terminal. Its commands have fixed responses and run entirely in the browser.

## Run locally

Use Node.js and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Check changes with `npm run lint`, `npm run type-check` and `npm run build`. Use `npm start` to preview the production build.

## Edit the portfolio

| File                                                        | Content                                            |
| ----------------------------------------------------------- | -------------------------------------------------- |
| `app/data/work.ts`                                          | Case studies, categories and project links         |
| `app/data/site.ts`                                          | Identity, preprints, experience and education      |
| `app/components/Home.tsx`                                   | Homepage highlights and featured project selection |
| `app/components/Workstation.tsx`                            | Terminal and commands                              |
| `app/components/Pixel.tsx`, `app/components/ProjectArt.tsx` | Icons and SVG project covers                       |
| `app/globals.css`                                           | Layouts, themes and motion                         |
| `scripts/build_resume.py`                                   | Editable one-page public résumé                    |

The résumé is checked in under `public/resume/`. To regenerate it, use Python 3 with ReportLab installed and run `python scripts/build_resume.py`. Check the rendered PDF before committing. The Next.js build requires no Python environment.

## Sources

The site uses self-hosted [Geist Sans and Geist Mono](https://vercel.com/font), [Lucide](https://lucide.dev) icons and [Radix](https://www.radix-ui.com/primitives) toggle controls. See the [workstation illustration notes](docs/workstation.md) for the generation prompt. The SARPulse slider compares HH backscatter layers from the [Brahmaputra–Majuli investigation](https://github.com/shoaib2000857/Sarpulse), acquired on July 22 and October 14, 2026. The Niryukti canvas illustrates an example objective surface.

## Repository inventory

The project catalogue lives at `/projects`, case studies at `/projects/[slug]`, and the searchable public snapshot at `/projects/archive`. Run `node scripts/refresh-public-archive.mjs` with an authenticated GitHub CLI to refresh the archive. The script checks visibility, reconciles personal and team repositories, deduplicates by repository ID and writes public metadata to `app/data/public-repositories.json`. Review the diff before publishing.
