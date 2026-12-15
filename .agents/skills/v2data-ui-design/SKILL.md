---
name: v2data-ui-design
description: v2data client UI design system and anti-AI-slop rules, adapted from the Finora Health website design system. Use before creating, reviewing, or modifying any page, component, layout, form, dashboard screen, or visual/copy presentation in the v2data client (Next.js, Tailwind CSS v4, Lucide). Premium minimalism, editorial marketing pages, utilitarian authenticated app. Surface any conflict and agree a deliberate exception: never silently drift.
---

# v2data UI Design

Apply this skill to every visual decision in the v2data client. Reference
implementation: the Finora Health website at
`/home/rohit/finora-health-website` (its `.agents/skills/finora-ui-design/SKILL.md`
and `src/styles/global.css`). This skill adapts Finora's system to a
voice-to-structured-notes product: same discipline and measurement
practice, with palette and product specifics chosen for v2data.

## 1. Design philosophy

- **Premium minimalism.** Calm, clear, trustworthy. The marketing site should
  feel like a quietly confident product brochure, not a software launch page
  template. The authenticated app should feel like a well-made tool its user
  opens every day.
- **Editorial, content-first marketing.** Strong typography and hierarchy
  carry public pages. Layouts read like a well-edited article: clear headline,
  measured line length, generous but intentional whitespace.
- **Utilitarian app surfaces.** Dashboard, upload, and notes screens optimise
  for repeated scanning and action, not decoration. Density is allowed where
  work happens; decoration is not.
- **Restrained colour.** Warm paper backgrounds dominate; muted petrol-slate
  anchors identity and actions; brass-ochre is a sparse signal accent. If
  everything is emphasised, nothing is.
- **Consistent spacing and alignment.** Every element sits on the spacing
  scale and the container grid. Misalignment is a defect, not a style choice.
- **Clear conversion without aggression.** One primary call to action per
  view, honest copy, no pressure tactics, no dark patterns.
- Every visual element must have a clear purpose. If you cannot state the
  purpose in one sentence, remove it.

## 2. Anti-AI-slop: prohibited patterns

Explicitly prohibit all of the following, however fashionable:

- Generic SaaS landing templates forced onto every page (hero, logo wall,
  feature grid, pricing cards, CTA banner) regardless of content.
- Excessive gradient backgrounds, gradient text, or purple/blue "AI"
  palettes.
- Saturated template colour pairings: bright blue with an orange call to
  action, neon or fully saturated fills, glowing or coloured shadows, and
  tinted section stripes alternating down the page. Colour is muted and
  functional only (palette discipline in section 3).
- Random floating decorative shapes, blobs, orbs, dotted grids, or noise
  textures.
- Unnecessary glassmorphism, backdrop blur, or frosted panels. Navigation is
  solid paper/white, never glass.
- Excessive rounded corners, pill-everything, and card-on-card-on-card
  nesting. Radius: buttons and inputs 6px, cards and images at most 8px.
- `font-extrabold` (800) and `font-black` (900) anywhere. Headings are 600,
  display may use 700. Body is 400, emphasis 500/600.
- Wide custom letter spacing (`tracking-[0.18em]` and above). The only
  letterspaced style is the eyebrow token (0.14em), at most one eyebrow per
  section, plain text, never a pill badge restating the headline.
- Eyebrow badges or pills above headlines. An eyebrow label carries new,
  factual information or it is removed.
- Decorative copy ("live pulse", "seamless magic", ornamental taglines).
  Every label must serve a function: real status, real dates, real counts
  from data, or removal.
- `shadow-xl`/`shadow-2xl` and blur above 8px on cards. Flat surfaces with
  1px borders by default; `shadow-sm` only for true elevation (menus,
  modals).
- Random mixing of radius values. Pick the values in this skill and keep them.
- Unicode characters or emoji used as icons or bullet markers, anywhere.
  Icons come from Lucide (`lucide-react`) only, and only where they aid
  scanning (upload, file, status, navigation), never decoration by default.
- Fake testimonials, fabricated user stories, star ratings, review counts,
  animated counters, or success metrics of any kind.
- Fake customer logos, partner logos, accreditation or award badges, and
  logo walls of identical text pills.
- Invented statistics, accuracy percentages, limits, or pricing. Claims must
  be verifiable from the product (for example, the transcription model and
  storage provider named in the backend README) or they are not made.
- Repetitive identical card grids on every page or section. Prefer editorial
  rows and two-column splits; cards are reserved for discrete items.
- Oversized typography with no hierarchy (huge headline over tiny body text).
- Generic stock-photo walls, hero stock imagery, or photo carousels. In
  particular, never present AI-generated imagery as real product screenshots,
  real users, or real recordings.
- Unnecessary animations, scroll-triggered reveals, parallax, carousels, or
  autoplaying media.
- Generic AI marketing copy ("revolutionise", "unlock", "supercharge",
  "seamless", relentless superlatives). Write plainly, specifically, and
  verifiably.
- The em dash character (Unicode U+2014) anywhere in client copy, headings,
  metadata, alt text, or docs. Rewrite with commas, colons, periods,
  parentheses, or a sentence split. This applies to the skill file too: refer
  to the character by name and codepoint only.
- Audio waveform decoration used as wallpaper, generic microphone hero
  imagery, or "AI brain/sparkle" motifs. A waveform appears only where it
  represents a real recording (playback, trim), drawn from real data.

If a pattern needs justification to include, it does not belong in this
product.

## 3. Colour tokens

Tokens are implemented once as Tailwind CSS v4 `@theme` variables in
`src/styles/global.css` and consumed semantically. Components never hard-code
hex values. This palette was chosen for v2data and differs from the Finora
reference palette on purpose: pattern and measurement practice are inherited,
values are not. Do not copy hex values between the two projects. Change a
value only with new contrast evidence recorded here and in `global.css`.

Why these colours suit v2data: muted petrol-slate reads as data, trust, and
calm, and its cool desaturated hue separates v2data from the warm reference
palette. A sparse brass-ochre accent comes from audio level metering and a
recording light: it marks live signal, so it appears only where a real
recording is involved, plus the small required-field mark in its deep form.
Warm paper gives documents and notes a paper ground without pure-white
glare. Slate ink carries text.

Palette discipline: colours are muted, like print ink, not screen-bright.
Saturated blue with a bright orange call to action is a template tell and
is prohibited: signal is never a button fill, a section background, or a
second call to action, and no component combines a primary fill with a
signal fill. Mist groups content functionally (icon tiles, selected states,
progress track) and is never alternated as tinted section stripes. Convert
any page to greyscale as a check: hierarchy must survive on type, spacing,
and borders alone, with colour only confirming action, status, or live
signal. If a colour looks bright or glowing at full size, it is the wrong
colour.

| Token         | Value     | Role                                                                 |
| ------------- | --------- | -------------------------------------------------------------------- |
| `primary`     | `#2C4F5E` | Primary brand/action colour, links, focus, dark sections             |
| `primary-deep` | `#1E3B47` | Hover/active state of primary, footer depth                          |
| `mist`        | `#EAE8DF` | Soft section background, icon tiles, selected fills                  |
| `paper`       | `#F5F2EB` | Default page background                                              |
| `signal`      | `#A67B35` | Sparse accent: real-audio waveform and level detail only. Never text |
| `signal-deep` | `#75551B` | The only amber allowed as small text                                 |
| `ink`         | `#1E262B` | Primary body text and headings                                       |
| `muted`       | `#59655F` | Secondary text, metadata                                             |
| `line`        | `#DBD8CB` | Hairline dividers and card borders (decorative)                      |
| `line-strong` | `#7C8478` | Input borders, boundaries that must be perceivable                   |
| `white`       | `#FFFFFF` | Cards, raised app surfaces, inputs                                   |

Contrast (measured, WCAG relative luminance):

- Primary on white 8.80:1, on paper 7.87:1, on mist 7.17:1: safe for text.
- White on primary 8.80:1, on primary-deep 11.85:1: safe for text on dark
  sections. Paper on primary-deep 10.60:1.
- Ink on white 15.36:1, on paper 13.74:1, on mist 12.51:1: safe for text.
- Muted `#59655F` is 6.08:1 on white, 5.44:1 on paper, 4.96:1 on mist: AA
  for normal text on every ground where metadata appears.
- Signal-deep `#75551B` is 6.84:1 on white, 6.12:1 on paper, 5.57:1 on
  mist: safe for small accent text.
- Signal `#A67B35` is 3.81:1 on white, 3.41:1 on paper: decoration only,
  never text, never the sole indicator of anything. White text on signal
  fails; do not set text directly on signal fills.
- Mist is a background tint, never a text colour.
- Status is never colour alone: status always pairs icon, text label, and
  (where useful) tint. Error text is ink with words, never red-only.
- Rule: any new text/background pairing must be checked to 4.5:1 (normal
  text) or 3:1 (large text) before it ships. Record the pairing in
  `global.css` comments.

## 4. Typography

- **Primary:** Manrope. Headings, display, navigation, buttons, emphasis.
- **Body/UI:** Inter. Paragraphs, forms, tables, app data, footnotes.
- Load via `@fontsource-variable/manrope` and `@fontsource-variable/inter`
  (self-hosted, as in Finora), `font-display: swap`, only the weights used.
  No layout-shifting swaps; reserve space with the tokenised scale.
- Scale (rem, 1rem = 16px base; line-height in parentheses):

  | Token     | Size/line-height                             | Use                                            |
  | --------- | -------------------------------------------- | ---------------------------------------------- |
  | `display` | 2.75rem/1.1 (3rem at lg)                     | Page hero headline only, one per page          |
  | `h1`      | 2.25rem/1.15                                 | Page title                                     |
  | `h2`      | 1.75rem/1.2                                  | Section headings                               |
  | `h3`      | 1.25rem/1.3                                  | Subsections, card and row titles               |
  | `lead`    | 1.125rem/1.6                                 | Intro paragraph under a headline, 1 to 2 sentences |
  | `body`    | 1rem/1.65                                    | Default paragraph and UI text                  |
  | `small`   | 0.875rem/1.55                                | Captions, helper text, metadata (never essential info below this) |
  | `eyebrow` | 0.75rem/1.4, uppercase, letterspaced, primary | Section labels: sparingly, one per section     |

- Weights: headings 600 (700 only for display), body 400, emphasis 500/600.
  Never fake-bold synthetic weights. No italics except genuine emphasis.
- Measure: body copy max about 65ch; long-form article measure about 68ch.
- Sentence case for headings and button labels. No ALL-CAPS headlines
  (eyebrow labels excepted).
- Hero headlines are short: about 4 to 8 words, at most 2 lines on desktop.
  Hero subtitles are 1 to 2 short sentences, never a paragraph.
- Exactly one `<h1>` per page; heading order never skips for visual sizing.

## 5. Spacing, layout, breakpoints

- Base unit 4px. Spacing follows the Tailwind default scale; section rhythm
  uses only `py-16` (mobile) to `py-24`/`py-32` (desktop). No arbitrary
  one-off values (`mt-[73px]`, `text-[#123456]`): if a value recurs it
  becomes a token, and if it does not recur it probably should not exist.
- Container: `site` = 75rem (1200px) max-width, inline padding 1.25rem to
  2rem (at md) to 3rem (at xl). `prose` = 42.5rem (680px) for articles and
  legal pages. Wide layouts only where a feature genuinely needs it, named
  and justified.
- Grid: 12-column mental model via Tailwind grid; prefer two-column editorial
  splits (text / supporting content) over uniform card grids. Gutters
  1.5rem to 2rem.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280,
  `2xl` 1536). Design mobile-first; test 360px, 768px, 1280px minimum.
- Vertical rhythm: heading, lead, body groups with consistent margins;
  whitespace separates sections, hairline borders separate within them.
- Marketing pages are editorial; app pages use the same container and rhythm
  but tighter groups where lists, forms, and players need density.

## 6. Components

### Buttons

Look at Finora `src/components/ui/Button.astro` for the reference behaviour,
then implement the React equivalent as `src/components/ui/button.tsx`.

- Variants only: `primary` (primary fill, white text), `secondary`
  (transparent, primary text, 1px primary border), `text` (primary link with
  optional Lucide arrow, underline offset on hover).
- Min height 48px, horizontal padding 1.5rem, radius 6px (`rounded-md`).
  Labels sentence case and action-specific ("Upload a recording", "Create
  account", "Sign in"): never "Click here" or bare "Submit".
- One primary button per view. Secondary actions use `secondary` or `text`.
- Hover: `primary-deep` fill (primary) or mist fill (secondary). Never
  scale, translate, or shadow "pop" effects. Transitions up to 200ms.
- Focus-visible: 2px primary outline, 2px offset. On dark primary grounds the
  primary outline is invisible, so dark-section buttons use a double or
  offset ring (white or signal-deep) that meets 3:1 against adjacent colours.
- Disabled state must remain legible; loading buttons show a Lucide
  `LoaderCircle` with `aria-busy` and keep their label.

### Links

- Primary; underline on hover in body copy (navigation uses colour/weight plus
  an `aria-current` underline). Never signal by colour alone in long text:
  pair with underline or weight. External links do not open new tabs unless
  the user is mid-form.

### Forms (React Hook Form + Zod)

Look at Finora `Field.astro` and `Input.astro` for the reference behaviour,
then implement React equivalents (`field.tsx`, `input.tsx`) driven by
React Hook Form and Zod schemas that mirror the backend DTO validation.

- Label above the control, always visible (no placeholder-as-label). Helper
  text under the label, error text under the control with
  `aria-describedby`, `aria-invalid`, and `role="alert"`; errors are words,
  never colour-only, never silent.
- Inputs: min height 48px, 1px `line-strong` border, white background,
  radius 6px, ink text; focus is primary border plus 2px primary focus
  ring. Required is marked in text with `*` in `signal-deep` plus sr-only
  "(required)", not colour alone.
- Correct `autocomplete` everywhere (`email`, `current-password`,
  `new-password`, `name`). Password fields get a visible show/hide button
  only if it is a real, tested control.
- Server errors (from the Spring API envelope) render in a single summary
  region at the top of the form plus field mapping where the API provides
  it. Never swallow an API error into a generic toast alone.
- Auth pages need no fake social-login buttons. Only render a sign-in method
  that the backend actually supports.

### Cards and lists

- Cards are reserved for genuinely discrete items (a note with its file).
  White fill, 1px `line` border, radius at most 8px, shadow only for true
  elevation (menus, modals). No icon-in-circle headers by default. The card
  title is the link to the detail page; avoid whole-card click targets for
  accessibility clarity.
- Lists of notes and files use editorial rows, not a card mosaic: status
  icon in a 48px mist tile (`size-12`, radius 6px, primary icon), title as
  link, metadata line ("Recording · 12 May 2026 · Processing"), status
  label with icon. Hairline dividers between rows.
- List items never use letter initials as the only identifier. Every row
  carries real metadata from the API: filename or note title, creation date,
  processing status. Never print metadata the API does not provide (no
  invented durations, word counts, or confidence scores).
- Any browsable list needs its real controls only: search filter wired to
  the query, and pagination wired to the Spring `Page` totals (previous,
  next, page position). No decorative filter tabs.
- Data states are mandatory for every API-backed view: loading skeletons
  (quiet pulse blocks, disabled under reduced motion), empty state (Lucide
  icon, one factual sentence, one primary action), and error state (plain
  mesmist plus retry). A spinner alone is not a state design.

### Upload

- The dropzone is a real, keyboard-accessible file input (`audio/*` accept)
  styled as a dashed `line-strong` region on white, mist on hover/focus.
  Drag styling must never be the only way to upload.
- Show the selected file as metadata (name, size in MB from the real file).
  Client validation mirrors the backend (audio only) and states the limit
  in words before upload, not as a surprise error after.
- Upload progress is a real progress bar (primary fill on mist track) with
  `role="progressbar"` and percentage text. After upload, the queued state
  polls note status (`GET /notes/status/{id}`) and says what is happening
  ("Transcribing your recording") with a `LoaderCircle`, motion-safe only.
- Failure states offer retry of the same step (re-upload, or re-request
  notes), never a dead end.

### Navigation (marketing)

- Desktop: restrained single row, height at most 72px, solid paper/white
  (sticky only if it stays unobtrusive). Typographic wordmark left, links
  centre/right, one primary CTA right. Links 1rem/500, primary or ink,
  hover underline. Active page: `aria-current="page"` plus underline/weight.
- Mobile: menu button (Lucide `Menu`/`X`, 48px target, `aria-expanded`),
  plain stacked link panel plus CTA. Links must remain reachable by keyboard
  and if JavaScript fails (progressive enhancement).
- Skip link ("Skip to content") is the first focusable element on every
  page.

### App shell (authenticated)

- Sidebar 240px to 260px on desktop: wordmark top, nav items with Lucide
  icons and sentence-case labels (Notes, Upload recording), active item in
  mist fill with primary text and `aria-current`, user email and a "Sign
  out" text button at the bottom. Only list destinations that exist.
- Top bar: page `<h1>` and, where it drives the real query, a search input.
  No fake notification bells, avatar menus, or settings icons that go
  nowhere.
- Mobile: sidebar collapses to a top bar with a 48px menu button opening
  the same nav. Touch targets at least 44px.
- Content sits in the `site` container. Greeting copy, if any, is one short
  factual line; no stat cards unless the numbers come from the real API and
  answer a real question.

### Note detail

- Title (h1), metadata line (created date, status), audio player fed by the
  real signed URL when available, then the structured notes rendered from
  real API fields (transcript and notes content as returned, styled with
  the prose scale). While processing, show status and poll; on failure,
  show the factual failure mesmist and the retry/request action.
- Destructive actions (delete note, delete file) are `text` or secondary
  buttons with an explicit confirmation step that names the item. Deleting
  is never a whole-row swipe or icon-only button without a label.

### Footer

- Primary-deep ground, paper text. Columns: brand plus short honest summary,
  Product (pages that exist), Account (sign in, create account), and a real
  link to the backend GitHub repository. Bottom row: copyright and only
  those legal pages that actually exist (no dead `href="#"` links, no social
  icons linking nowhere, no newsletter pop-up markup).

### Imagery and product preview

- No stock photography and no photo carousels. The marketing hero visual is a
  product preview built from real UI components showing clearly sample note
  content (a labelled sample recording title, sample transcript lines turning
  into structured notes), white card, 1px `line` border, radius at most 8px.
  It is a UI illustration, never presented as a screenshot of a real user,
  a real recording, or evidence of outcomes. No per-image captions needed
  when the preview itself is labelled sample content in its heading area.
- Any future photograph must be real and licensed, recorded with source and
  placement before use, natural aspect ratios (`aspect-[4/3]`, `16/10`
  hero), radius at most 8px, responsive sizes, explicit dimensions, lazy
  below the fold, descriptive `alt` (empty only when purely decorative).

### Borders, shadows, focus, motion

- Borders: 1px `line` token; `line-strong` where the boundary must be
  perceivable (inputs, dropzone). Shadows: `shadow-sm` for menus/modals
  only; flat editorial surfaces by default.
- Focus-visible everywhere: 2px solid primary, 2px offset; never
  `outline: none` without a replacement.
- Motion: transitions at most 200ms, ease-out, opacity and transform only,
  entirely disabled under `prefers-reduced-motion` (including loading
  pulse and spinner, which become static). No scroll animations, parallax,
  carousels, or autoplaying media. FAQs, if added, use native
  `<details>`/`<summary>` (zero JS, keyboard accessible) unless a genuine
  need is documented.
- Client components (islands) exist only for genuine interactivity: auth
  forms, upload, polling, dashboard data, mobile menu state. All indexable
  marketing content is server-rendered static HTML in Next.js (SSG/ISR).
  Auth and app routes carry `noindex`.

### Logo

- Approved monogram (owner-requested, `docs/logo.md`): a lowercase `v2`
  drawn as two strokes at one weight, `v` at x-height in primary on light
  grounds (paper on dark), `2` in signal. The lockup pairs the mark with the
  wordmark "v2data" in Manrope 700 rendered as HTML text, never outlined.
  Product UI uses the no-tile mark. The primary-deep tile version is for
  favicon and app icon only. No further symbols (microphones, waveform
  decoration, sparkles) without owner approval, and the mark must never read
  as a generic "AI voice" cliché.

## 7. SEO and content presentation (visual rules)

- Every public page has unique metadata (title, description, canonical),
  Open Graph and Twitter card tags, and correct robots/sitemap entries.
  Preview and staging hosts are excluded from indexing.
- Exactly one `<h1>` per page, logical heading order, descriptive alt text,
  semantic landmarks, skip link, `aria-current` navigation.
- Structured data (JSON-LD) only where truthful: `Organization`, `WebSite`,
  `BreadcrumbList`, `SoftwareApplication`. Never `aggregateRating`, reviews,
  or offer prices that do not exist.
- Indexable text exists in the server-rendered HTML with JavaScript
  disabled. Content that appears only after hydration does not count.
- Internal linking between relevant public pages. No thin or doorway pages
  created to fill the sitemap: a route ships only with meaningful content.
- International, plainly understandable English. No keyword stuffing.

## 8. Good vs bad decisions (worked examples)

**Good (marketing hero).** Paper ground. Eyebrow "Voice to structured notes"
(plain label, primary). H1 "Recordings, turned into clear notes." at display
size, ink, weight 600. One lead sentence: upload an audio recording and
v2data transcribes it into structured notes you can read and search.
Primary button "Upload a recording", secondary "See how it works". Right
column: one sample note preview card (white, hairline border) showing a
short sample transcript becoming titled notes, labelled as sample. Below,
a hairline facts strip with verifiable facts only: transcription provider,
storage provider, account model. No statistics, no badges, no gradient.
Every element's purpose is obvious.

**Bad (hero).** Full-bleed gradient mesh, three floating glass cards
("10,000+ happy users", "98% transcription accuracy", five stars), pulsing
CTA, stock photo of a smiling person wearing headphones pointing at
nothing. Every claim fabricated, every banned pattern present.

**Good (notes list).** Editorial rows with hairline dividers: status icon
tile, note title as link, metadata "Team standup recording · 12 May 2026 ·
Ready", status label with icon. Pagination from real totals. Empty state
offers "Upload a recording". Loading skeletons while the query runs.

**Bad (note card).** Rounded-3xl gradient card, emoji microphone, "AI magic
summary unlocked!", invented confidence score, fake tags. Prohibited on
every point.

**Good (trust content).** Plain statements of fact and limits: recordings
are uploaded to the backend and stored in Cloudflare R2, transcription runs
through Cloudflare Workers AI, access uses signed URLs and email-verified
accounts, and the beta is free while that is true. Trust earned by clarity.

**Bad (trust content).** Logo wall of invented customers, testimonial
carousel, "SOC2" style badges, uptime promises. Unverifiable equals
prohibited, always.

**Good (FAQ).** Native `<details>` list, question in `<summary>`, plain
answer, works with JS disabled and prints well.

**Bad (FAQ).** Hydration-only animated accordion hiding answers from the
DOM until clicked: indexable content absent from static HTML.

## 9. Accessibility requirements (visual)

WCAG 2.2 AA: contrast per section 3; visible focus per section 6; 44px
targets; motion per section 6; never colour-alone meaning; labels and
errors per section 6; heading hierarchy per section 4. Test every new
component: keyboard only, 200% zoom, reduced motion, and (for marketing)
JavaScript disabled.

## 10. File structure (Next.js adaptation)

- `src/app/`: routes only ((marketing), (auth), (app) groups); no business
  logic in page files beyond composition.
- `src/components/ui/`: design-system primitives (button, field, input,
  badge, skeleton).
- `src/components/layout/`: header, footer, sidebar, mobile menu.
- `src/components/<feature>/`: feature components (notes, upload, auth).
- `src/lib/`: API client and types, auth token handling, site constants,
  SEO helpers.
- `src/styles/global.css`: design tokens as the single source of truth,
  with a header comment pointing back to this skill and recording contrast
  ratios. Components consume semantic tokens only.
- Keep components small and single-purpose. Typed props, strict TypeScript,
  no unexplained `any`, no dead code, no giant monolithic page files.

## 11. Before shipping any UI

- [ ] Serves a purpose stated in section 1; no section 2 pattern present.
- [ ] Colours, spacing, and type are tokens, not arbitrary values; radius
      and shadows follow section 6.
- [ ] No `font-extrabold`/`font-black`; at most the weights in section 4.
- [ ] Contrast pairs checked (4.5:1 / 3:1) and noted in `global.css`.
- [ ] Focus, hover, active, disabled, loading, empty, and error states
      defined; keyboard pass done.
- [ ] Responsive at 360 / 768 / 1280; reduced-motion respected.
- [ ] Indexable content is server-rendered HTML; any client island is
      justified by genuine interactivity; auth/app routes are `noindex`.
- [ ] No fabricated claims, people, partners, statistics, prices, or
      ratings introduced.
- [ ] Greyscale check passes; signal appears only as section 3 allows,
      with no tinted section stripes and no saturated fills.
- [ ] Alt text written; images responsive with dimensions; sample preview
      content is labelled sample content.
- [ ] Zero em dash characters (U+2014) in project-authored files; search
      before finishing.
