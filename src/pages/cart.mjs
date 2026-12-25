import { html } from "../lib/html.mjs";
import { product } from "../data/products.mjs";
import { button, empty, iconButton, note, pageHead, pairs, stepper } from "../components/index.mjs";

const items = [
  [product.lamp, "Iris", 1],
  [product.mug, "Ember", 2],
  [product.plant, "Terracotta pot", 1],
];

export default {
  title: "Cart",
  nav: "products",
  body: html`
    ${pageHead({ title: "Your cart", back: { href: "products.html", label: "Keep shopping" } })}

    <div data-cart>
      <div class="grid" data-cart-full>
        <section class="card pad s-8">
          <ul class="rows">
            ${items.map(
              ([item, detail, count]) =>
                html`<li class="line-item" data-price="${item.price}">
                  <img src="images/products/${item.id}.svg" alt="" width="104" height="83" />
                  <div class="grow" style="flex-basis: 140px">
                    <h2><a href="product.html">${item.name}</a></h2>
                    <p class="small faint">${detail}</p>
                  </div>
                  ${stepper(count, item.name)}
                  <span class="price num" style="min-width: 76px; text-align: right" data-line></span>
                  ${iconButton("trash", `Remove ${item.name}`, { attrs: "data-remove" })}
                </li>`,
            )}
          </ul>
        </section>
        <section class="card pad stack s-4">
          <h2>Summary</h2>
          ${pairs(
            [
              ["Products", '<span class="num" data-sum></span>'],
              ["Discount", '<span class="num" data-saving></span>'],
              ["Delivery", '<span class="num" data-delivery></span>'],
            ],
            ["Total", "<span data-total></span>"],
          )}
          <form class="row" data-code>
            <input class="input" name="code" placeholder="Discount code" aria-label="Discount code" />
            ${button("Apply", { look: "soft", type: "submit" })}
          </form>
          ${button("Go to checkout", { look: "solid", href: "checkout.html", className: "full", after: "right" })}
          ${note("Try the code <b>SANA10</b> to see a discount.")}
        </section>
      </div>
      <section class="card" data-cart-empty hidden>
        ${empty({
          title: "Your cart is empty",
          text: "Have a look at the products and add something you like.",
          actions: button("Browse products", { look: "solid", href: "products.html" }),
        })}
      </section>
    </div>
  `,
};
