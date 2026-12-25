# Sana's Theme

A calm, violet dashboard theme with light and dark mode. It has 25 pages, a set of small components, its own icons, charts and illustrations, and no framework.

![Home page in light mode](preview/home-light.png)

| Dark mode | Products |
| --- | --- |
| ![Home page in dark mode](preview/home-dark.png) | ![Products page](preview/products.png) |

| Tasks | Sign in |
| --- | --- |
| ![Task board](preview/tasks.png) | ![Sign in page](preview/sign-in.png) |

## Features

- Light and dark mode that follow the system and remember your choice
- Sidebar that collapses on a computer and slides in on a phone
- Page search with `Ctrl K`
- Tables with search, filters, sorting, pages and row selection
- Line, bar, ring and small trend charts, drawn as SVG without a library
- Forms with clear error messages
- Working cart, calendar, messages and drag-and-drop task board
- Keyboard support, screen reader labels and reduced motion
- Logo, 12 avatars, 8 product pictures, 4 scenes and an icon set, all drawn for this theme

## Pages

| Group | Pages |
| --- | --- |
| Overview | Home, Analytics, Projects |
| Shop | Orders, Products, Product details, Cart, Checkout, Customers, Customer profile, Invoices, Invoice details |
| Workspace | Messages, Calendar, Tasks |
| Account | Settings, Pricing, Help, Sign in, Sign up, Reset password, Welcome steps |
| Basics | Components, Empty state, Page not found |

## Run

Node.js 20 or newer is needed.

```bash
npm install
npm run dev
```

Open `http://localhost:4173`. The pages rebuild when you save a file.

| Command | What it does |
| --- | --- |
| `npm run dev` | Builds the pages, serves them and watches for changes |
| `npm run build` | Builds the pages into `dist/`, ready for any static host |
| `npm test` | Builds the pages and checks links, images, ids, labels and chart data |

## Make it yours

Change the colours, corners and font in `src/styles/tokens.css`. Every component reads its colours from there, in both modes.

A page is one file in `src/pages/`:

```js
import { html } from "../lib/html.mjs";
import { button, card, pageHead } from "../components/index.mjs";

export default {
  title: "Gifts",
  body: html`
    ${pageHead({ title: "Gifts", actions: button("Add gift", { look: "solid", before: "plus" }) })}
    ${card({ title: "This week", body: "Nothing here yet." })}
  `,
};
```

Add the page to `src/data/navigation.mjs` to show it in the menu. [SKILL.md](SKILL.md) explains the design rules and lists the components.

## Structure

```text
src/pages/        one file for each page
src/components/   buttons, cards, fields, tables, menus and charts
src/layouts/      page with a sidebar, and page for forms
src/styles/       tokens and styles
src/scripts/      browser code
src/data/         sample data
src/images/       logo, avatars, products and scenes
scripts/          build and local server
tests/            checks for the built pages
```

All people, orders and numbers are sample data. The theme has no server, so forms show a message instead of saving. The font is Figtree, loaded from Google Fonts.
