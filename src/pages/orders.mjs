import { html, money } from "../lib/html.mjs";
import { orders, orderTone } from "../data/sales.mjs";
import { badge, button, dataTable, moreMenu, pageHead, person, search, segments } from "../components/index.mjs";

const states = ["All", "Preparing", "Shipped", "Delivered", "Cancelled"];

export default {
  title: "Orders",
  body: html`
    ${pageHead({
      title: "Orders",
      note: "Everything that was bought in November",
      actions: [
        button("Export", { before: "download", attrs: 'data-toast="Export started"' }),
        button("New order", { look: "solid", before: "plus", href: "products.html" }),
      ],
    })}
    ${dataTable({
      noun: "orders",
      caption: "Orders",
      pick: true,
      tools: html`${segments(states, { label: "Status", item: (text, i) => `data-table-group="${i ? text : ""}"` })}
        <div class="end grow" style="justify-content: end">${search("Search orders", "data-table-search")}</div>`,
      columns: [
        { label: "Order", sort: "order" },
        { label: "Customer", sort: "buyer" },
        { label: "Product" },
        { label: "Date", sort: "day" },
        { label: "Status" },
        { label: "Total", sort: "total", end: true },
        { label: "Options", hidden: true, end: true },
      ],
      rows: orders.map((order) => ({
        id: order.id,
        group: order.state,
        sort: { order: order.id, buyer: order.buyer.name, day: order.day, total: order.total },
        cells: [
          html`<a class="link num" href="invoice.html">${order.id}</a>`,
          person(order.buyer, order.buyer.city, 34),
          html`<div class="row">
            <img class="thumb" src="images/products/${order.item.id}.svg" alt="" width="52" height="42" />
            <span>${order.item.name}${order.count > 1 && html` <span class="faint">x ${order.count}</span>`}</span>
          </div>`,
          order.date,
          badge(order.state, orderTone[order.state], true),
          html`<span class="strong">${money(order.total)}</span>`,
          moreMenu(`Options for ${order.id}`, [
            { label: "Open invoice", icon: "receipt", href: "invoice.html" },
            { label: "Mark as shipped", icon: "truck" },
            "-",
            { label: "Cancel order", icon: "x", risky: true },
          ]),
        ],
      })),
    })}
  `,
};
