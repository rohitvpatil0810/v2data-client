<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# v2data client: project instructions

This file is the source of truth for project-wide instructions, alongside
`.agents/skills/v2data-ui-design/SKILL.md`. Read both before implementing any
unit of work. If a request conflicts with either, surface the conflict instead
of silently violating it.

## Product

- v2data turns audio recordings into structured notes. The client talks to the
  Spring Boot backend in `../v2data` (context path `/api`, envelope
  `{message, data, error, timestamp}`, JWT access and refresh tokens).
- Public marketing pages are server-rendered for SEO. Auth and app routes are
  `noindex` and client-rendered where they need tokens, uploads, or polling.

## Standing rules

- No em dash character (Unicode U+2014) in copy, headings, metadata, alt text,
  comments, or docs. Rewrite with commas, colons, periods, or a sentence
  split. Search for U+2014 before committing; zero matches required.
- Never fabricate testimonials, customer logos, statistics, accuracy claims,
  prices, or ratings. Claims must be verifiable from the product.
- Semantic design tokens only (`src/styles/global.css`). No arbitrary hex or
  one-off spacing values in components.
- Strict TypeScript. No unexplained `any`. Small single-purpose components;
  routes only compose in `src/app`.
- Conventional Commits, one logical unit per commit, in sequential order.
  Never commit secrets or `.env*` files (`.env.example` is the exception).
  Inspect `git status` before and after each commit.

## Workflow: strict sequential execution

Work in small, verifiable units (foundation, logo, backend API support,
marketing, auth, dashboard). Validate each unit, commit it, then proceed.
At the end of each unit report: what was implemented, important files,
checks performed, commit hash and message, unresolved issues, next unit.

## Scripts

- `npm run dev` development server on port 3000
- `npm run build` production build
- `npm run lint` ESLint
