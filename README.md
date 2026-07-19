# Stanford IEEE Student Branch

Website for Stanford’s IEEE Student Branch — events, team, chapters, resources, and contact.

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4

## Requirements

- Node.js **20.19+** (or 22.13+ / 24+)
- npm 10+

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Dev server (Turbopack)   |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | Run ESLint               |

## Pages

| Route              | Description                                      |
| ------------------ | ------------------------------------------------ |
| `/`                | Home — hero, pillars, featured events, press     |
| `/events`          | Upcoming, recent, historic highlights, archive   |
| `/team`            | Officers, faculty, advisors, past leadership     |
| `/chapters`        | MTT-S, PES, EDS overview                         |
| `/chapters/[slug]` | Individual chapter pages (`mtt-s`, `pes`, `eds`) |
| `/resources`       | Bay Area IEEE & engineering links                |
| `/contact`         | Students, alumni, and partners                   |

## Project structure

```
src/
  app/           # App Router pages & layout
  components/    # Shared UI (Header, Footer, etc.)
  data/          # Typed site content
public/
  img/           # Logos, officer photos, event images
```

### Updating content

Most copy and listings live in `src/data/`:

| File            | Contents                                      |
| --------------- | --------------------------------------------- |
| `events.ts`     | Featured, upcoming, archive, press, companies |
| `team.ts`       | Officers, faculty, advisors, past leadership  |
| `chapters.ts`   | Technical student branch chapters             |
| `resources.ts`  | External resource links                       |
| `site.ts`       | Nav, email, mailing list, Luma, LinkedIn      |

Images go under `public/img/` (paths in data files are like `/img/officers/...`).

## Contact

- Email: [ieee@ee.stanford.edu](mailto:ieee@ee.stanford.edu)
- Calendar: [Luma](https://luma.com/calendar/cal-LO8vEyiS1bADtaM)
- LinkedIn: [Stanford IEEE](https://www.linkedin.com/company/stanford-ieee)
