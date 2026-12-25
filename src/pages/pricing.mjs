import { html } from "../lib/html.mjs";
import { icon } from "../lib/icons.mjs";
import { badge, button, card, fold, pageHead } from "../components/index.mjs";

const plans = [
  ["Seed", "For trying things out", 0, 0, ["1 person", "20 products", "Email help"]],
  [
    "Studio",
    "For small teams that sell every day",
    24,
    19,
    ["10 people", "Unlimited products", "Discount codes", "Help within a day"],
  ],
  [
    "Garden",
    "For shops with more than one place",
    68,
    54,
    ["Unlimited people", "Many warehouses", "Your own domain", "A person to call"],
  ],
];

export default {
  title: "Pricing",
  body: html`
    <div class="narrow stack" style="max-width: 1080px">
      ${pageHead({
        title: "Simple prices",
        note: "Start for free and change your plan whenever you like",
        actions: html`<div class="segments" role="group" aria-label="Billing" data-billing>
          <button type="button" aria-pressed="true" data-value="monthly">Monthly</button>
          <button type="button" aria-pressed="false" data-value="yearly">Yearly, save 20%</button>
        </div>`,
      })}

      <div class="tiles" style="--tile: 290px">
        ${plans.map(
          ([name, about, monthly, yearly, points], i) =>
            html`<section class="card plan ${i === 1 && "best"}">
              <div class="stack tight">
                <div class="row between"><h2>${name}</h2>${i === 1 && badge("Most chosen", "accent")}</div>
                <p>${about}</p>
                <p class="plan-price num"><span data-monthly="${monthly}" data-yearly="${yearly}">$${monthly}</span> <small>a month</small></p>
              </div>
              <ul>
                ${points.map((point) => html`<li>${icon("check")}${point}</li>`)}
              </ul>
              ${button(monthly ? `Choose ${name}` : "Start for free", { look: i === 1 ? "solid" : "soft", href: "sign-up.html", className: "full" })}
            </section>`,
        )}
      </div>

      ${card({
        title: "Questions about prices",
        body: html`<div class="rows">
          ${fold("Can I stop at any time?", "Yes. Your plan stays active until the end of the month you paid for.", true)}
          ${fold("What happens to my data?", "You can download everything for 60 days after you stop.")}
          ${fold("Do you offer discounts?", "Schools and charities pay half. Write to us and we set it up.")}
        </div>`,
      })}
    </div>
  `,
};
