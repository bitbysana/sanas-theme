import { icon } from "../lib/icons.mjs";
import { who } from "../data/people.mjs";
import { html, money } from "../lib/html.mjs";
import { orders, orderTone } from "../data/sales.mjs";
import { badge, button, card, chart, face, field, glyph, moreMenu, pageHead, table } from "../components/index.mjs";

const someone = who.hana;

const facts = [
  ["mail", someone.email],
  ["phone", "+81 6 0000 0000"],
  ["pin", "Osaka, Japan"],
  ["calendar", "Customer since March 2024"],
];

const trail = [
  ["bag", "", "Ordered a Lagoon chair", "26 November"],
  ["star", "warn", "Rated the Ember mug 5 out of 5", "14 November"],
  ["chat", "info", "Asked about delivery to a new address", "2 November"],
  ["gift", "good", "Used a birthday discount", "19 October"],
];

export default {
  title: someone.name,
  nav: "customers",
  body: html`
    ${pageHead({
      title: someone.name,
      back: { href: "customers.html", label: "Customers" },
      actions: [
        button("Message", { before: "chat", href: "messages.html" }),
        button("New order", { look: "solid", before: "plus", href: "products.html" }),
      ],
    })}

    <div class="grid">
      <div class="stack s-4">
        <section class="card pad stack">
          <div class="row wide">
            ${face(someone, 84, true)}
            <div>
              <p class="strong" style="font-size: 1.125rem">${someone.name}</p>
              <p>${someone.role}</p>
              <p style="margin-top: 6px">${badge("Regular", "accent")}</p>
            </div>
          </div>
          <ul class="stack tight">
            ${facts.map(([name, text]) => html`<li class="row"><span class="faint">${icon(name, { size: 18 })}</span>${text}</li>`)}
          </ul>
        </section>
        ${card({
          title: "Private note",
          body: html`<form class="stack tight" data-form="Note saved">
            ${field("Note", { rows: 4, value: "Prefers parcels on Saturdays. Leave them with the neighbour on the left." })}
            <div>${button("Save note", { look: "soft", className: "small", type: "submit" })}</div>
          </form>`,
        })}
      </div>

      <div class="stack s-8">
        <dl class="card stats">
          ${[
            ["Total spent", "$1,846"],
            ["Orders", "17"],
            ["Average order", "$108.60"],
          ].map(
            ([label, value]) =>
              html`<div class="stat">
                <dt>${label}</dt>
                <dd class="stat-value num">${value}</dd>
              </div>`,
          )}
        </dl>
        ${card({
          title: "Spending",
          note: "Last six months",
          body: chart(
            "Bar chart of spending over six months",
            {
              kind: "bars",
              prefix: "$",
              labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
              series: [{ name: "Spent", tone: 1, values: [120, 89, 214, 156, 305, 269] }],
            },
            200,
          ),
        })}
        ${card({
          title: "Orders",
          flush: true,
          body: html`<div style="padding: 10px 0 8px">
            ${table({
              caption: `Orders from ${someone.name}`,
              columns: [
                { label: "Order" },
                { label: "Product" },
                { label: "Date" },
                { label: "Status" },
                { label: "Total", end: true },
                { label: "Options", hidden: true, end: true },
              ],
              rows: orders.slice(5, 9).map((order) => ({
                cells: [
                  html`<a class="link num" href="invoice.html">${order.id}</a>`,
                  order.item.name,
                  order.date,
                  badge(order.state, orderTone[order.state], true),
                  html`<span class="strong">${money(order.total)}</span>`,
                  moreMenu(`Options for ${order.id}`, [
                    { label: "Open invoice", icon: "receipt", href: "invoice.html" },
                  ]),
                ],
              })),
            })}
          </div>`,
        })}
        ${card({
          title: "History",
          body: html`<ol class="trail">
            ${trail.map(
              ([name, tone, text, time]) =>
                html`<li>
                  ${glyph(name, tone)}
                  <div>
                    <p class="strong">${text}</p>
                    <p class="small faint">${time}</p>
                  </div>
                </li>`,
            )}
          </ol>`,
        })}
      </div>
    </div>
  `,
};
