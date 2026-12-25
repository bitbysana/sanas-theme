import { html } from "../lib/html.mjs";

const themeScript = `(() => {
  const saved = localStorage.getItem("sana-theme");
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved ?? (dark ? "dark" : "light");
  document.documentElement.dataset.rail = localStorage.getItem("sana-rail") ?? "full";
})();`;

export const document = ({ title, about, body }) =>
  html`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${about ?? `${title} page of Sana's Theme`}" />
    <title>${title} | Sana's Theme</title>
    <link rel="icon" href="images/logo.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&display=swap" />
    <link rel="stylesheet" href="assets/theme.css" />
    <script>${themeScript}</script>
    <script src="assets/app.js" defer></script>
  </head>
  <body>
    <a class="skip" href="#main">Skip to content</a>
    ${body}
    <div class="toasts" data-toasts role="status" aria-live="polite"></div>
  </body>
</html>`;
