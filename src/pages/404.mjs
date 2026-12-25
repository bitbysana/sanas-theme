import { html } from "../lib/html.mjs";
import { button } from "../components/index.mjs";

export default {
  title: "Page not found",
  body: html`
    <div class="empty" style="min-height: 70dvh; align-content: center">
      <img src="images/scenes/lost.svg" alt="404" width="420" height="245" style="width: min(420px, 100%)" />
      <h1>This page drifted away</h1>
      <p>The address may be old, or there is a small mistake in it.</p>
      <div class="row wrap">
        ${button("Go home", { look: "solid", href: "index.html" })}
        ${button("Search pages", { before: "search", attrs: "data-finder-open" })}
      </div>
    </div>
  `,
};
