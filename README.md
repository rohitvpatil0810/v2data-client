# v2data client

Web client for v2data: upload audio recordings or record live in the browser,
transcribe them through the Spring Boot backend, and read the structured notes
that come back. Public marketing pages are server-rendered for SEO. Sign in,
upload, live recording, and notes work is an authenticated workspace.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS v4 with the design tokens in `src/styles/global.css`
- TanStack Query for server state, React Hook Form and Zod for forms
- Lucide icons, Manrope and Inter (self-hosted variable fonts)

Design rules live in `.agents/skills/v2data-ui-design/SKILL.md` and
`AGENTS.md`. Read both before changing any UI.

## Backend

The client talks to the Spring Boot API in [v2data](https://github.com/rohitvpatil0810/v2data):

- Base URL from `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8080/api`)
- Envelope: `{message, data, error, timestamp}`
- Auth: `POST /auth/login`, `POST /auth/register`, `GET /auth/verify`,
  `POST /auth/refresh-token`, `POST /auth/logout`
- Live recording: `POST /auth/live-ticket` (short-lived ticket), then a
  WebSocket to `/ws/live` on the API origin

## Live recording

The record page (`/dashboard/record`, also linked from the sidebar and the
dashboard header button) captures microphone audio with an AudioWorklet
(`public/pcm-worklet.js`, 16 kHz mono PCM), shows the interim transcript while
you speak, and redirects to the finished note when you stop. The ticket is
requested only after microphone setup, so permission prompts cannot expire
it.

## Develop

```sh
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000. Production deployment target is Vercel.
