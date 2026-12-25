import { html } from "../lib/html.mjs";
import { button, field, option, toggle } from "../components/index.mjs";

const panels = [
  html`<h1 tabindex="-1">What brings you here?</h1>
    <fieldset class="stack tight">
      <legend class="sr">Reason</legend>
      ${option("I run a shop", "Sell products and follow orders", { name: "reason", checked: true })}
      ${option("I work with clients", "Plan projects and send invoices", { name: "reason" })}
      ${option("I am only looking", "Show me around with sample data", { name: "reason" })}
    </fieldset>`,
  html`<h1 tabindex="-1">Tell us about your shop</h1>
    ${field("Shop name", { required: true, placeholder: "Little Garden" })}
    <div class="pair">
      ${field("City", { required: true, placeholder: "Lahore" })}
      ${field("Team size", { options: ["Only me", "2 to 5", "6 to 20", "More than 20"] })}
    </div>`,
  html`<h1 tabindex="-1">Stay in the loop</h1>
    <div class="card pad rows" style="box-shadow: inset 0 0 0 1px var(--line)">
      ${toggle("New orders", "As soon as somebody buys something", true)}
      ${toggle("Weekly summary", "Every Monday morning by email", true)}
      ${toggle("Tips", "Short ideas for your shop")}
    </div>`,
];

export default {
  title: "Welcome",
  layout: "focus",
  body: html`<section class="focus-form roomy" data-flow>
    <div class="stack tight">
      <ol class="steps" aria-hidden="true">
        ${panels.map(() => "<li></li>")}
      </ol>
      <p class="small faint" data-flow-label aria-live="polite"></p>
    </div>
    ${panels.map((panel, i) => html`<div class="stack" data-step-panel ${i > 0 && "hidden"}>${panel}</div>`)}
    <div class="row between">
      <div>${button("Back", { look: "ghost", before: "left", attrs: "data-flow-back hidden" })}</div>
      ${button("Continue", { look: "solid", attrs: "data-flow-next" })}
    </div>
  </section>`,
};
