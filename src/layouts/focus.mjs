import { html } from "../lib/html.mjs";
import { document } from "./document.mjs";
import { iconButton } from "../components/index.mjs";

export const focus = ({ title, about, body }) =>
  document({
    title,
    about,
    body: html`<div class="focus">
      <main class="focus-main" id="main" tabindex="-1">
        <header>
          <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="34" height="34" /><span>Sana's Theme</span></a>
          ${iconButton("moon", "Use dark mode", { attrs: "data-theme-toggle" })}
        </header>
        ${body}
      </main>
      <aside class="focus-art"><img src="images/scenes/arches.svg" alt="" /></aside>
    </div>`,
  });
