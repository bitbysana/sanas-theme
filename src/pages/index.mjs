import { me, who } from "../data/people.mjs";
import { product } from "../data/products.mjs";
import { html, json, money } from "../lib/html.mjs";
import { months, orders, orderTone } from "../data/sales.mjs";
import {
  badge,
  button,
  card,
  chart,
  delta,
  face,
  key,
  meter,
  moreMenu,
  pageHead,
  person,
  spark,
  table,
} from "../components/index.mjs";

const stats = [
  ["Revenue", "$48,290", 12.4, [22, 26, 24, 31, 29, 36, 34, 41, 48], 1],
  ["Orders", "1,204", 8.1, [12, 14, 13, 17, 19, 18, 22, 24, 27], 2],
  ["New customers", "318", -2.6, [34, 31, 33, 29, 30, 27, 28, 25, 26], 4],
  ["Average order", "$40.10", 3.9, [35, 36, 35, 37, 38, 37, 39, 39, 40], 3],
];

const year = {
  kind: "line",
  prefix: "$",
  labels: months,
  series: [
    {
      name: "This year",
      tone: 1,
      area: true,
      values: [18200, 21400, 20100, 25800, 24600, 30200, 33900, 31800, 37400, 41200, 44800, 48290],
    },
    {
      name: "Last year",
      tone: "mute",
      previous: true,
      values: [15100, 16800, 18900, 19400, 21000, 22600, 24100, 26900, 27700, 30400, 33100, 35900],
    },
  ],
};

const month = {
  kind: "line",
  prefix: "$",
  labels: ["2", "5", "8", "11", "14", "17", "20", "23", "26", "29"],
  series: [
    { name: "This month", tone: 1, area: true, values: [3900, 4300, 4100, 4900, 5400, 5000, 5600, 5200, 4800, 5090] },
    {
      name: "Last month",
      tone: "mute",
      previous: true,
      values: [3600, 3900, 4200, 4000, 4500, 4700, 4400, 4900, 4300, 4100],
    },
  ],
};

const best = [
  [product.chair, "142 sold", 86],
  [product.backpack, "118 sold", 71],
  [product.lamp, "97 sold", 58],
  [product.watch, "64 sold", 39],
];

const activity = [
  [who.clara, "uploaded the winter campaign photos", "12 minutes ago"],
  [who.bilal, "fixed the delivery fee at checkout", "1 hour ago"],
  [who.june, "approved the November budget", "3 hours ago"],
  [who.farah, "answered 14 customer questions", "Yesterday"],
];

const orderMenu = [
  { label: "View customer", icon: "user", href: "customer.html" },
  { label: "Open invoice", icon: "receipt", href: "invoice.html" },
];

export default {
  title: "Home",
  about: "A clean shop dashboard with sales, orders and team activity",
  body: html`
    ${pageHead({
      title: `Good to see you, ${me.name.split(" ")[0]}`,
      note: "Sales are up this month. Four orders are waiting to be packed.",
      actions: [
        button("Export", { before: "download", attrs: 'data-toast="Report is on its way"' }),
        button("Add product", { look: "solid", before: "plus", href: "products.html" }),
      ],
    })}

    <div class="stack">
      <dl class="card stats">
        ${stats.map(
          ([label, value, change, values, tone]) =>
            html`<div class="stat">
              <dt>${label}</dt>
              <dd class="row"><span class="stat-value num">${value}</span>${delta(change)}</dd>
              <dd>${spark(`${label} trend`, values, tone)}</dd>
            </div>`,
        )}
      </dl>

      <div class="grid">
        ${card({
          title: "Sales",
          note: "Compared with the period before",
          className: "s-8",
          action: html`<div class="segments" role="group" aria-label="Period" data-chart-switch="sales">
            <button type="button" aria-pressed="false" data-chart-config='${json(month)}'>Month</button>
            <button type="button" aria-pressed="true" data-chart-config='${json(year)}'>Year</button>
          </div>`,
          body: html`<div id="sales" class="stack">
            ${chart("Line chart of sales compared with the period before", year, 280)}
            ${key([
              ["Current", 1],
              ["Before", "mute"],
            ])}
          </div>`,
        })}
        ${card({
          title: "Where orders come from",
          note: "Last 30 days",
          className: "s-4",
          body: html`<div class="stack">
            ${chart(
              "Ring chart of orders by source",
              {
                kind: "ring",
                caption: "orders",
                parts: [
                  { name: "Website", value: 602, tone: 1 },
                  { name: "Instagram", value: 301, tone: 2 },
                  { name: "Email", value: 193, tone: 3 },
                  { name: "Friends", value: 108, tone: 4 },
                ],
              },
              210,
            )}
            ${key([
              ["Website", 1, "50%"],
              ["Instagram", 2, "25%"],
              ["Email", 3, "16%"],
              ["Friends", 4, "9%"],
            ])}
          </div>`,
        })}
        ${card({
          title: "Latest orders",
          className: "s-8",
          flush: true,
          action: button("All orders", { look: "ghost", className: "small", href: "orders.html", after: "right" }),
          body: html`<div style="padding: 10px 0 8px">
            ${table({
              caption: "Latest orders",
              columns: [
                { label: "Customer" },
                { label: "Product" },
                { label: "Status" },
                { label: "Total", end: true },
                { label: "Options", hidden: true, end: true },
              ],
              rows: orders.slice(0, 5).map((order) => ({
                cells: [
                  person(order.buyer, order.id),
                  order.item.name,
                  badge(order.state, orderTone[order.state], true),
                  html`<span class="strong">${money(order.total)}</span>`,
                  moreMenu(`Options for ${order.id}`, orderMenu),
                ],
              })),
            })}
          </div>`,
        })}
        ${card({
          title: "Best sellers",
          className: "s-4",
          body: html`<ul class="rows">
            ${best.map(
              ([item, sold, share]) =>
                html`<li class="row">
                  <img class="thumb" src="images/products/${item.id}.svg" alt="" width="52" height="42" />
                  <div class="grow stack snug">
                    <p class="row between"><a class="strong" href="product.html">${item.name}</a><span class="small faint num">${sold}</span></p>
                    ${meter(share, `${item.name} share of target`)}
                  </div>
                </li>`,
            )}
          </ul>`,
        })}
        ${card({
          title: "Team activity",
          className: "s-7",
          body: html`<ul class="rows">
            ${activity.map(
              ([someone, text, time]) =>
                html`<li class="row">
                  ${face(someone, 38)}
                  <p class="grow"><span class="strong">${someone.name}</span> ${text}</p>
                  <span class="small faint">${time}</span>
                </li>`,
            )}
          </ul>`,
        })}
        <section class="banner s-5 row between wide">
          <div class="grow stack tight">
            <h2>Winter sale starts Monday</h2>
            <p>Eight products are ready. Two still need a new photo before they can go live.</p>
            <div>${button("Check products", { look: "light", href: "products.html" })}</div>
          </div>
          <img src="images/scenes/empty.svg" alt="" width="170" height="128" />
        </section>
      </div>
    </div>
  `,
};
