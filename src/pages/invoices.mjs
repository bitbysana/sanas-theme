import { html, money } from "../lib/html.mjs";
import { invoices, invoiceTone } from "../data/sales.mjs";
import { badge, button, dataTable, glyph, moreMenu, pageHead, person, search, segments } from "../components/index.mjs";

const sum = (state) => invoices.filter((item) => item.state === state).reduce((total, item) => total + item.total, 0);

const totals = [
  ["Paid", "done", "good"],
  ["Due", "clock", "warn"],
  ["Overdue", "alert", "bad"],
];

export default {
  title: "Invoices",
  body: html`
    ${pageHead({
      title: "Invoices",
      note: "Keep track of what is paid and what is not",
      actions: button("New invoice", { look: "solid", before: "plus", href: "invoice.html" }),
    })}

    <div class="stack">
      <dl class="card stats">
        ${totals.map(
          ([state, icon, tone]) =>
            html`<div class="stat">
              <div class="row">
                ${glyph(icon, tone)}
                <div>
                  <dt>${state}</dt>
                  <dd class="stat-value num">${money(sum(state), 0)}</dd>
                </div>
              </div>
            </div>`,
        )}
      </dl>
      ${dataTable({
        noun: "invoices",
        caption: "Invoices",
        tools: html`${segments(["All", ...Object.keys(invoiceTone)], {
          label: "Status",
          item: (text, i) => `data-table-group="${i ? text : ""}"`,
        })}
          <div class="end grow" style="justify-content: end">${search("Search invoices", "data-table-search")}</div>`,
        columns: [
          { label: "Invoice", sort: "number" },
          { label: "Client", sort: "client" },
          { label: "Issued", sort: "day" },
          { label: "Status" },
          { label: "Total", sort: "total", end: true },
          { label: "Options", hidden: true, end: true },
        ],
        rows: invoices.map((item) => ({
          group: item.state,
          sort: { number: item.id, client: item.client.name, day: item.day, total: item.total },
          cells: [
            html`<a class="link num" href="invoice.html">${item.id}</a>`,
            person(item.client, item.client.email, 34),
            item.issued,
            badge(item.state, invoiceTone[item.state], true),
            html`<span class="strong">${money(item.total)}</span>`,
            moreMenu(`Options for ${item.id}`, [
              { label: "Open", icon: "receipt", href: "invoice.html" },
              { label: "Send a reminder", icon: "send" },
            ]),
          ],
        })),
      })}
    </div>
  `,
};
