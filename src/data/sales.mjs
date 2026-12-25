import { people } from "./people.mjs";
import { products } from "./products.mjs";

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const states = ["Delivered", "Shipped", "Preparing", "Delivered", "Cancelled", "Delivered", "Shipped"];

export const orderTone = { Delivered: "good", Shipped: "info", Preparing: "warn", Cancelled: "bad" };

export const orders = Array.from({ length: 28 }, (_, i) => {
  const item = products[(i * 3 + 1) % products.length];
  const count = (i % 3) + 1;
  const day = 28 - i;

  return {
    id: `SN-${2048 - i}`,
    buyer: people[(i * 5 + 2) % people.length],
    item,
    count,
    total: item.price * count + 6,
    state: states[i % states.length],
    day,
    date: `${day} November 2026`,
  };
});

const invoiceStates = ["Paid", "Due", "Paid", "Overdue", "Paid", "Draft"];

export const invoiceTone = { Paid: "good", Due: "warn", Overdue: "bad", Draft: "" };

export const invoices = Array.from({ length: 20 }, (_, i) => ({
  id: `INV-${String(316 - i).padStart(4, "0")}`,
  client: people[(i * 7 + 3) % people.length],
  total: 420 + ((i * 617) % 3900),
  state: invoiceStates[i % invoiceStates.length],
  day: 30 - i,
  issued: `${30 - i} November 2026`,
}));
