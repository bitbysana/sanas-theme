---
name: sanas-theme
description: Design rules and components of Sana's Theme, a violet dashboard theme with light and dark mode. Use it to build or restyle admin pages, dashboards, shops, forms, tables, settings and sign-in pages.
---

# Sana's Theme

Calm, soft and clear. White cards float on a light violet page, one violet accent marks what matters, and words are short and friendly.

## Start

1. Find the closest page in `src/pages/` and read it.
2. Build the new page from the components in `src/components/`.
3. Take every colour, corner and shadow from `src/styles/tokens.css`.
4. Check the page in light mode, in dark mode and at a width of 390 pixels.
5. Run `npm test`.

## Colours

| Token | Use |
| --- | --- |
| `--bg` | Page behind the cards |
| `--surface` | Cards, fields and the active menu item |
| `--sunken` | Quiet areas inside a card |
| `--raised` | Menus, windows and messages above the page |
| `--line`, `--line-strong` | Dividers and field borders |
| `--text`, `--text-soft`, `--text-faint` | Titles, body and small details |
| `--accent` | Main button, active page, switches |
| `--accent-soft`, `--accent-ink` | Soft fills and the text on them, links |
| `--good`, `--warn`, `--bad`, `--info` | States, always with a word next to them |
| `--chart-1` to `--chart-4` | Chart series, always in this order |
| `--chart-mute` | The period before, or a plan |

Never write a colour in a page. If a colour is missing, add a token for both modes.

## Shape and type

- Cards use `--r-l`, fields and menus use `--r-m`, buttons and badges are round.
- The space between cards is `--gap`. Cards have 22 pixels of space inside.
- The font is Figtree. Titles have a weight of 650, labels 600 and body text 400.
- Numbers in tables and statistics use the class `num`, so digits line up.
- Labels are normal sentences, never all capitals.

## Components

| Need | Function |
| --- | --- |
| Page title and actions | `pageHead({ title, note, back, actions })` |
| Card | `card({ title, note, action, body, className, flush })` |
| Button | `button(label, { look, href, before, after })` with `solid`, `soft`, `plain`, `ghost` or `danger` |
| Icon button | `iconButton(icon, label)` |
| Field | `field(label, { type, options, rows, hint, before, required })` |
| Choices | `choice`, `toggle`, `option`, `segments`, `stepper` |
| State | `badge(label, tone, dot)`, `note(text, tone)`, `meter(value, label, tone)` |
| People | `face`, `faces`, `person` |
| Table | `table` for a short list, `dataTable` for search, filters, sorting and pages |
| Chart | `chart(label, config, height)`, `spark(label, values, tone)`, `key(items)` |
| Overlays | `menu`, `moreMenu`, `dialog` |
| Nothing to show | `empty({ title, text, actions, image })` |

The Components page shows all of them.

## Layout

- `layout: "app"` has the sidebar and the top bar. It is the default.
- `layout: "focus"` has one form and a picture. Use it for signing in and first steps.
- `.grid` has 12 columns. Children take a width with `s-3`, `s-4`, `s-5`, `s-6`, `s-7`, `s-8` or `s-9` and are full width on a phone.
- `.tiles` makes equal cards, `.stack` places things below each other, `.row` side by side.

## Rules

- One solid button for each view. Everything else is soft, plain or ghost.
- Every icon button needs a label. Every field needs a visible label.
- A list page needs a search, an empty state and a way to add something.
- A chart starts at zero, has one scale and has a label that says what it shows.
- Errors say how to fix the problem and stay next to the field.
- Motion is short. It must also work with reduced motion.
- Menus and windows close with Escape and give the focus back.
