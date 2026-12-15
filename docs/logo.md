# v2data logo brief

Owner-requested monogram, designed in code as SVG stroke paths on
2026-12-15. No raster source, no generated imagery.

## Construction

- Canvas 72 by 64 units. One stroke weight throughout: 6.5 units, round
  caps and joins.
- Lowercase `v` at x-height (top y=26, baseline y=48) so it reads as part of
  the lowercase wordmark `v2data` next to the full-height `2`.
- `2` is a single continuous stroke: top curve, diagonal down to the
  baseline, then a horizontal baseline stroke.
- The tile version (`src/app/icon.svg`, favicon and app icon only) adds a
  `primary-deep` field with 9 unit corners. Product UI uses the no-tile
  mark so the header does not read as an app icon.

## Files

| File | Ground | v colour | 2 colour |
| ---- | ------ | -------- | -------- |
| `public/logo-mark.svg` | paper, white | `primary #2C4F5E` | `signal #A67B35` |
| `public/logo-mark-on-dark.svg` | `primary-deep #1E3B47` | `paper #F5F2EB` | `signal #A67B35` |
| `src/app/icon.svg` | tile `primary-deep` | `paper #F5F2EB` | `signal #A67B35` |

The React lockup is `src/components/ui/logo.tsx`: mark plus HTML wordmark
`v2data` in Manrope 700. Never outline the wordmark as paths.

## Usage rules

- Clear space: at least one stroke width (6.5 units) on every side.
- Minimum size: 24px tall for the lockup in product UI. The tile icon
  remains recognisable down to 16px.
- Do not recolour beyond the table, swap the two stroke colours, add
  gradients, shadows, outlines, rotation, or extra symbols (microphones,
  waveforms as decoration, sparkles).
- Do not separate, stretch, or re-space the `v` and `2` strokes.
- Signal in the mark is identity use of the accent. It does not license
  signal-coloured buttons or fills elsewhere (SKILL.md section 3).
