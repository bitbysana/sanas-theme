import { html, money } from "../lib/html.mjs";
import { product } from "../data/products.mjs";
import { button, card, choice, field, option, pageHead, pairs } from "../components/index.mjs";

const items = [
  [product.lamp, 1],
  [product.mug, 2],
  [product.plant, 1],
];

const sum = items.reduce((total, [item, count]) => total + item.price * count, 0);

export default {
  title: "Checkout",
  nav: "products",
  body: html`
    ${pageHead({ title: "Checkout", back: { href: "cart.html", label: "Cart" } })}

    <form class="grid" data-form="Thank you, your order is placed" data-next="invoice.html">
      <div class="stack s-8">
        ${card({
          title: "Delivery address",
          body: html`<div class="stack">
            <div class="pair">
              ${field("First name", { required: true, attrs: 'autocomplete="given-name"' })}
              ${field("Last name", { required: true, attrs: 'autocomplete="family-name"' })}
            </div>
            ${field("Email", { type: "email", required: true, before: "mail", hint: "We send your receipt here", attrs: 'autocomplete="email"' })}
            ${field("Street and number", { required: true, before: "pin", attrs: 'autocomplete="street-address"' })}
            <div class="pair">
              ${field("Post code", { required: true, attrs: 'autocomplete="postal-code"' })}
              ${field("City", { required: true, attrs: 'autocomplete="address-level2"' })}
            </div>
          </div>`,
        })}
        ${card({
          title: "Delivery speed",
          body: html`<fieldset class="pair">
            <legend class="sr">Delivery speed</legend>
            ${option("Standard", "Arrives in 3 to 5 days", { name: "speed", checked: true, end: "Free" })}
            ${option("Tomorrow", "Order before 6 pm", { name: "speed", end: "$12" })}
          </fieldset>`,
        })}
        ${card({
          title: "Payment",
          body: html`<div class="stack">
            <fieldset class="pair">
              <legend class="sr">Payment method</legend>
              ${option("Pay on delivery", "Cash or card at your door", { name: "payment", checked: true })}
              ${option("Bank transfer", "We send the details by email", { name: "payment" })}
            </fieldset>
            ${choice("I agree to the terms and the return policy", { name: "terms", attrs: "required" })}
          </div>`,
        })}
      </div>

      <section class="card pad stack s-4" style="align-self: start">
        <h2>Your order</h2>
        <ul class="rows">
          ${items.map(
            ([item, count]) =>
              html`<li class="row">
                <img class="thumb" src="images/products/${item.id}.svg" alt="" width="52" height="42" />
                <p class="grow"><span class="strong">${item.name}</span><br /><span class="small faint">${count} x ${money(item.price)}</span></p>
                <span class="strong num">${money(item.price * count)}</span>
              </li>`,
          )}
        </ul>
        ${pairs(
          [
            ["Products", money(sum)],
            ["Delivery", "Free"],
          ],
          ["Total", money(sum)],
        )}
        ${button("Place order", { look: "solid", type: "submit", className: "full", before: "lock" })}
      </section>
    </form>
  `,
};
