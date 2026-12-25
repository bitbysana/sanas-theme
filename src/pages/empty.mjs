import { html } from "../lib/html.mjs";
import { button, empty, pageHead } from "../components/index.mjs";

export default {
  title: "Collections",
  about: "How a page looks before anything is added",
  body: html`
    ${pageHead({ title: "Collections" })}
    <section class="card">
      ${empty({
        title: "Make your first collection",
        text: "Collections group products for a season, a gift idea or a sale. You can add products to it later.",
        actions: [
          button("New collection", { look: "solid", before: "plus", attrs: 'data-toast="Collection created"' }),
          button("Read more", { look: "ghost", href: "help.html" }),
        ],
      })}
    </section>
  `,
};
