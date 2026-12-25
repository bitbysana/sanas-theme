import { who } from "../data/people.mjs";
import { html, money } from "../lib/html.mjs";
import { product } from "../data/products.mjs";
import { badge, button, pageHead, pairs, table } from "../components/index.mjs";

const lines = [
  [product.chair, 4],
  [product.lamp, 4],
  [product.plant, 6],
];

const sum = lines.reduce((total, [item, count]) => total + item.price * count, 0);
const tax = sum * 0.1;

export default {
  title: "Invoice INV-0316",
  nav: "invoices",
  body: html`
    <div class="narrow">
      ${pageHead({
        title: "INV-0316",
        back: { href: "invoices.html", label: "Invoices" },
        actions: [
          button("Print", { before: "print", attrs: "data-print" }),
          button("Send", { look: "solid", before: "send", attrs: 'data-toast="Invoice sent"' }),
        ],
      })}

      <article class="card sheet stack" style="--gap: 32px">
        <header class="row between wrap top">
          <div class="row">
            <img src="images/logo.svg" alt="" width="44" height="44" />
            <p><span class="strong">Sana's Shop</span><br /><span class="small faint">18 Garden Street, Lisbon</span></p>
          </div>
          ${badge("Due 14 December", "warn", true)}
        </header>
        <div class="pair">
          <div>
            <p class="small faint">Billed to</p>
            <p class="strong">${who.george.name}</p>
            <p>Malmo Studio<br />${who.george.email}</p>
          </div>
          ${pairs([
            ["Invoice number", "INV-0316"],
            ["Issued", "30 November 2026"],
            ["Payment", "Bank transfer"],
          ])}
        </div>
        ${table({
          caption: "Items on this invoice",
          columns: [
            { label: "Item" },
            { label: "Price", end: true },
            { label: "Quantity", end: true },
            { label: "Total", end: true },
          ],
          rows: lines.map(([item, count]) => ({
            cells: [
              html`<span class="strong">${item.name}</span>`,
              money(item.price),
              count,
              html`<span class="strong">${money(item.price * count)}</span>`,
            ],
          })),
        })}
        <div style="width: min(320px, 100%); margin-left: auto">
          ${pairs(
            [
              ["Items", money(sum)],
              ["Tax, 10%", money(tax)],
            ],
            ["Total due", money(sum + tax)],
          )}
        </div>
        <p class="small faint">Thank you for your order. Please pay within 14 days and use the invoice number as the reference.</p>
      </article>
    </div>
  `,
};
