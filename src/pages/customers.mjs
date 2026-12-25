import { people } from "../data/people.mjs";
import { html, money } from "../lib/html.mjs";
import {
  badge,
  button,
  dataTable,
  dialog,
  field,
  iconButton,
  moreMenu,
  pageHead,
  person,
  search,
  segments,
} from "../components/index.mjs";

const groups = [
  ["Regular", "accent"],
  ["New", "info"],
  ["Away", ""],
];

const rows = people.map((someone, i) => {
  const [group, tone] = groups[[0, 0, 1, 0, 2, 0, 1, 0, 0, 2, 1, 0][i]];
  return { someone, group, tone, orders: group === "New" ? 1 : 4 + ((i * 7) % 19), spent: 48 + ((i * 389) % 1900) };
});

export default {
  title: "Customers",
  body: html`
    ${pageHead({
      title: "Customers",
      note: "The people who keep the shop running",
      actions: button("Add customer", { look: "solid", before: "plus", attrs: 'data-dialog-open="new-customer"' }),
    })}
    ${dataTable({
      noun: "customers",
      caption: "Customers",
      pick: true,
      tools: html`${segments(["All", ...groups.map(([name]) => name)], {
        label: "Group",
        item: (text, i) => `data-table-group="${i ? text : ""}"`,
      })}
        <div class="end grow" style="justify-content: end">${search("Search customers", "data-table-search")}</div>`,
      columns: [
        { label: "Name", sort: "name" },
        { label: "City", sort: "city" },
        { label: "Group" },
        { label: "Orders", sort: "orders", end: true },
        { label: "Spent", sort: "spent", end: true },
        { label: "Options", hidden: true, end: true },
      ],
      rows: rows.map(({ someone, group, tone, orders, spent }) => ({
        id: someone.name,
        group,
        sort: { name: someone.name, city: someone.city, orders, spent },
        cells: [
          html`<a href="customer.html">${person(someone, someone.email, 40)}</a>`,
          someone.city,
          badge(group, tone),
          orders,
          html`<span class="strong">${money(spent)}</span>`,
          html`<div class="row" style="justify-content: end; gap: 0">
            ${iconButton("chat", `Message ${someone.name}`, { href: "messages.html" })}
            ${moreMenu(`Options for ${someone.name}`, [
              { label: "Open profile", icon: "user", href: "customer.html" },
              { label: "Copy email", icon: "copy", attrs: `data-copy="${someone.email}"` },
              "-",
              { label: "Remove", icon: "trash", risky: true },
            ])}
          </div>`,
        ],
      })),
    })}
    ${dialog(
      "new-customer",
      "Add a customer",
      html`<form class="stack" data-form="Customer added" data-reset>
        ${field("Full name", { required: true, placeholder: "Nadia Karim" })}
        ${field("Email", { type: "email", required: true, before: "mail", placeholder: "nadia@example.com" })}
        ${field("City", { placeholder: "Casablanca" })}
        <div class="dialog-foot">
          ${button("Cancel", { attrs: "data-dialog-close" })} ${button("Add customer", { look: "solid", type: "submit" })}
        </div>
      </form>`,
    )}
  `,
};
