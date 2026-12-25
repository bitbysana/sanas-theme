import { html, money } from "../lib/html.mjs";
import { products } from "../data/products.mjs";
import { badge, button, dialog, field, iconButton, pageHead, rating, segments } from "../components/index.mjs";

const kinds = [...new Set(products.map(({ kind }) => kind))];

const stock = (count) => {
  if (!count) return badge("Sold out", "bad", true);
  return count < 20 ? badge(`${count} left`, "warn", true) : badge("In stock", "good", true);
};

export default {
  title: "Products",
  body: html`
    ${pageHead({
      title: "Products",
      note: `${products.length} products in ${kinds.length} groups`,
      actions: [
        button("View cart", { before: "cart", href: "cart.html" }),
        button("Add product", { look: "solid", before: "plus", attrs: 'data-dialog-open="new-product"' }),
      ],
    })}

    <div class="stack">
      <div>
        ${segments(["All", ...kinds], {
          label: "Product group",
          attrs: "data-filter",
          item: (text, i) => `data-value="${i ? text : ""}"`,
        })}
      </div>
      <div class="tiles">
        ${products.map(
          (item) =>
            html`<article class="card product" data-kind="${item.kind}">
              <a href="product.html" tabindex="-1" aria-hidden="true"><img src="images/products/${item.id}.svg" alt="" width="400" height="320" /></a>
              ${iconButton("heart", `Save ${item.name}`, { className: "save", attrs: 'aria-pressed="false" data-like' })}
              <div class="product-body">
                <div>
                  <p class="row between small"><span class="faint">${item.kind}</span>${rating(item.rating)}</p>
                  <h2><a href="product.html">${item.name}</a></h2>
                </div>
                <p class="row between">
                  <span class="price num">${money(item.price, 0)}${item.was && html`<s>${money(item.was, 0)}</s>`}</span>
                  ${stock(item.stock)}
                </p>
              </div>
            </article>`,
        )}
      </div>
    </div>

    ${dialog(
      "new-product",
      "Add a product",
      html`<form class="stack" data-form="Product added" data-reset>
        ${field("Product name", { required: true, placeholder: "Cloud blanket" })}
        <div class="pair">
          ${field("Price", { type: "number", required: true, attrs: 'min="1" step="0.01"', placeholder: "49.00" })}
          ${field("Group", { options: kinds })}
        </div>
        ${field("Description", { rows: 3 })}
        <div class="dialog-foot">
          ${button("Cancel", { attrs: "data-dialog-close" })} ${button("Add product", { look: "solid", type: "submit" })}
        </div>
      </form>`,
    )}
  `,
};
