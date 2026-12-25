import { icon } from "../lib/icons.mjs";
import { who } from "../data/people.mjs";
import { html, money } from "../lib/html.mjs";
import { product, products } from "../data/products.mjs";
import { badge, button, card, face, fold, iconButton, meter, pageHead, rating, stepper } from "../components/index.mjs";

const item = product.chair;

const shades = [
  ["Lagoon", "#0a9488"],
  ["Iris", "#6b46f2"],
  ["Rose", "#d6336c"],
  ["Honey", "#e79a1b"],
];

const reviews = [
  [who.june, 5, "Comfortable from the first day, and the colour is even nicer in real life."],
  [who.kofi, 5, "Easy to build in ten minutes. The legs feel solid."],
  [who.elif, 4, "Lovely chair. Delivery took a day longer than planned."],
];

export default {
  title: item.name,
  nav: "products",
  body: html`
    ${pageHead({ title: item.name, back: { href: "products.html", label: "Products" } })}

    <div class="grid">
      <div class="s-7 stack">
        <img class="gallery-main" src="images/products/${item.id}.svg" alt="${item.name}, front view" width="400" height="320" />
      </div>
      <section class="card pad stack s-5">
        <div class="row between">${badge(item.kind, "accent")}${rating(item.rating, item.reviews)}</div>
        <p class="stat-value num">${money(item.price)}</p>
        <p>A soft reading chair with a curved back and solid walnut legs. The cover comes off, so it is easy to wash.</p>
        <fieldset class="stack tight">
          <legend class="label" style="margin-bottom: 10px">Colour</legend>
          <div class="shades">
            ${shades.map(
              ([name, value], i) =>
                html`<label style="--shade: ${value}" title="${name}"><input type="radio" name="shade" value="${name}" ${!i && "checked"} /><span class="sr">${name}</span></label>`,
            )}
          </div>
        </fieldset>
        <div class="row wrap">
          ${stepper(1, item.name)}
          ${button("Add to cart", { look: "solid", before: "cart", className: "grow", attrs: 'data-toast="Added to your cart"' })}
          ${iconButton("heart", `Save ${item.name}`, { attrs: 'aria-pressed="false" data-like' })}
        </div>
        <ul class="stack tight">
          ${[
            ["truck", "Free delivery for orders above $150"],
            ["back", "Send it back within 30 days"],
            ["shield", "Five years of guarantee"],
          ].map(([name, text]) => html`<li class="row"><span class="faint">${icon(name)}</span>${text}</li>`)}
        </ul>
      </section>

      ${card({
        title: "Details",
        className: "s-7",
        body: html`<div class="rows">
          ${fold("Size and weight", "72 cm wide, 78 cm deep and 84 cm high. The seat is 44 cm above the floor. It weighs 14 kg.", true)}
          ${fold("Materials", "Walnut legs, steel springs and a cotton cover with recycled filling.")}
          ${fold("Care", "Take the cover off and wash it at 30 degrees. Wipe the legs with a dry cloth.")}
        </div>`,
      })}
      ${card({
        title: "Reviews",
        note: `${item.reviews} people rated this chair`,
        className: "s-5",
        body: html`<div class="stack">
          <div class="stack snug">
            ${[
              [5, 82],
              [4, 13],
              [3, 5],
            ].map(
              ([stars, share]) =>
                html`<div class="row"><span class="small num" style="width: 52px">${stars} stars</span><div class="grow">${meter(share, `${stars} star reviews`, 3)}</div><span class="small num" style="width: 34px; text-align: right">${share}%</span></div>`,
            )}
          </div>
          <ul class="rows">
            ${reviews.map(
              ([someone, stars, text]) =>
                html`<li class="row top">
                  ${face(someone, 38)}
                  <div class="grow">
                    <p class="row between"><span class="strong">${someone.name}</span>${rating(stars)}</p>
                    <p>${text}</p>
                  </div>
                </li>`,
            )}
          </ul>
        </div>`,
      })}

      <section class="stack">
        <h2>Goes well with</h2>
        <div class="tiles">
          ${products
            .filter(({ id }) => ["lamp", "plant", "mug", "bottle"].includes(id))
            .map(
              (other) =>
                html`<article class="card product">
                  <a href="product.html" tabindex="-1" aria-hidden="true"><img src="images/products/${other.id}.svg" alt="" width="400" height="320" /></a>
                  <div class="product-body">
                    <p class="row between"><a class="strong" href="product.html">${other.name}</a><span class="price num">${money(other.price, 0)}</span></p>
                  </div>
                </article>`,
            )}
        </div>
      </section>
    </div>
  `,
};
