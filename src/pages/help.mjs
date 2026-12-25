import { html } from "../lib/html.mjs";
import { icon } from "../lib/icons.mjs";
import { button, card, field, fold, glyph } from "../components/index.mjs";

const topics = [
  ["flag", "", "First steps", "Set up your shop in an hour"],
  ["truck", "good", "Delivery", "Prices, parcels and returns"],
  ["card", "warn", "Payments", "Invoices, taxes and refunds"],
  ["users", "info", "Your team", "Invite people and set roles"],
];

const questions = [
  [
    "How do I change the delivery price?",
    "Open Settings, choose your plan and set a new price for each country. The change is live right away.",
  ],
  ["Can two people edit the same product?", "Yes. You see who else is there, and both changes are kept."],
  [
    "How do I refund an order?",
    "Open the order, choose Refund in its menu and enter the amount. The money arrives in 3 to 5 days.",
  ],
  [
    "Does the theme work on a phone?",
    "Yes. Every page is made for small screens first, and wide tables scroll sideways.",
  ],
];

export default {
  title: "Help",
  body: html`
    <div class="narrow stack">
      <section class="banner row between wrap wide">
        <div class="grow stack tight" style="flex-basis: 280px">
          <h1>How can we help?</h1>
          <p>Pick a topic, read a quick answer or write to us. We reply within a day.</p>
        </div>
        <img src="images/scenes/help.svg" alt="" width="240" height="100" />
      </section>

      <div class="tiles" style="--tile: 190px">
        ${topics.map(
          ([symbol, tone, title, text]) =>
            html`<a class="card pad stack tight" href="#answers">${glyph(symbol, tone)}
              <span><span class="strong">${title}</span><br /><span class="small">${text}</span></span>
            </a>`,
        )}
      </div>

      <div id="answers">
        ${card({
          title: "Common questions",
          body: html`<div class="rows">${questions.map(([question, answer], i) => fold(question, answer, !i))}</div>`,
        })}
      </div>

      ${card({
        title: "Still stuck?",
        note: "Tell us what happened",
        body: html`<form class="stack" data-form="Thank you, we will write back soon" data-reset>
          <div class="pair">
            ${field("Your name", { required: true })}
            ${field("Email", { type: "email", required: true, before: "mail" })}
          </div>
          ${field("Your question", { rows: 4, required: true })}
          <div class="row between wrap">
            <p class="row small faint">${icon("clock", { size: 18 })}Usually answered in 4 hours</p>
            ${button("Send question", { look: "solid", type: "submit" })}
          </div>
        </form>`,
      })}
    </div>
  `,
};
