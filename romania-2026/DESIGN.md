# Design system

Everything below is already implemented in `index.html`. This file exists so that a future edit —
by a person or by an agent — stays consistent instead of re-deciding from scratch.

## Palette — the Romanian tricolour

Defined as CSS custom properties on `:root`.

| Token | Hex | Role |
|---|---|---|
| `--navy` | `#002B7F` | Flag blue. Headings, hero background, chips, links. Safe as text. |
| `--gold` | `#FCD116` | Flag yellow. **Fills only — never text.** Meal chips, quote borders, card top rules. Always dark ink on top of it. |
| `--red` | `#CE1126` | Flag red. **Meaning only — never decoration.** Reserved for anything requiring advance action: booking-required notices, the car-rental warning. Always paired with a word, never colour alone. |
| `--ink` | `#0F172A` | Body text, dark surfaces. |
| `--s50` / `--s100` / `--s200` | `#F8FAFC` / `#F1F5F9` / `#E2E8F0` | Page, card fills, hairlines. |
| `--muted` | `#64748B` | Secondary text. |

Balance is roughly **60% neutrals, 30% navy, 10% yellow and red combined**. Whitespace does the
work; when something feels flat, add space rather than colour.

Every pairing currently in use passes WCAG AA:

| Pairing | Ratio |
|---|---|
| Navy on white | 12.7 : 1 |
| White on navy | 12.7 : 1 |
| Ink on yellow fill | 12.1 : 1 |
| Red on white | 5.6 : 1 |
| White on red fill | 5.6 : 1 |

If you introduce a new pairing, check it before shipping.

## Typography

**Assistant** (Google Fonts), weights 400 / 500 / 600 / 700 — one family throughout.
Fallback: `Arial, Helvetica, sans-serif`.

Do not add a second family. Work Sans and Inter were used in an earlier draft and removed: they
contain no Hebrew glyphs, so every Hebrew string silently fell back to the browser default.
Any font used here must ship real Hebrew.

## Structure

`<html lang="he" dir="rtl">`. Sections in order:

1. **Hero** — navy field, tricolour stripe above it, title, stat row.
2. **Sticky jump nav** — hidden in print.
3. **Route overview** — four cards plus a driving-distances note.
4. **Day by day** — 16 `.day` cards, the core of the guide.
5. **Restaurant picks** — 10 cards.
6. **Desserts** — table.
7. **Attraction prices** — table.
8. **Tips** — grid.
9. **Footer.**

## Day card anatomy

Each `.day` has a `.day-h` header (date, title, location) and a `.day-b` body of `.line` rows.

A `.line` is one entry:

- **`.kind`** — the chip. Navy for attractions, yellow (`.kind.eat`) for meals, ink (`.kind.stay`) for accommodation.
- **`.body`** — holds `.ttl` (name, usually linked), `.meta` (address, hours, official prices) and optionally `.say`.
- **`.say`** — the personal opinion, in a gold-bordered quote. This is the voice of the guide. Facts live in `.meta`; judgement lives in `.say`. Do not mix them.
- **`.price`** — optional, right-aligned: the amount in RON with an approximate ILS figure beneath.
- **`.who`** — optional pill marking who did the activity, e.g. "the kids", "the parents".

Two callout blocks exist: `.skip` (neutral, slate) for context, and `.alert` (red left border) for
things that need action before you go.

## Currency

Prices show Romanian lei with an approximate shekel figure beneath, converted at **0.68 ILS per
RON** — the rate that matches the actual card charges from the trip.

If prices are ever refreshed, update the rate in three places together: the `.price em` values, the
lede of the attractions section, and the footer note.

## Content rules

- **No personal names.** The guide refers to "the kids", "the parents", "the 8-year-old". The repo is public; keep it that way.
- **Honesty over completeness.** Places that were not worth it are either stated as such (Bran Castle) or omitted entirely. Nothing is included just because it was visited.
- **Every claim is checkable.** Prices come from official sites or from what was actually paid. Links were verified to resolve. If you add a place, verify it the same way.

## Print

A `@media print` block and an `@page` rule produce a clean 14-page A4 PDF with all links live.
`.day`, `.pick`, `.tip`, `.alert` and table rows are set `break-inside: avoid`.

If you change the layout, re-export with `node tools/build-pdf.mjs` and check the page breaks
still land sensibly.
