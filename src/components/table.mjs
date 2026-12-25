import { button } from "./button.mjs";
import { empty } from "./display.mjs";
import { icon } from "../lib/icons.mjs";
import { html, cx } from "../lib/html.mjs";

const heading = ({ label, sort, end, hidden }) => {
  if (hidden) return html`<th scope="col"><span class="sr">${label}</span></th>`;

  return html`<th scope="col" class="${end && "end"}">
    ${sort ? html`<button type="button" data-sort="${sort}">${label}${icon("sort", { size: 15 })}</button>` : label}
  </th>`;
};

export const table = ({ caption, columns, rows, pick = false }) =>
  html`<div class="table-scroll" tabindex="0" role="region" aria-label="${caption}">
    <table class="table">
      <caption class="sr">${caption}</caption>
      <thead>
        <tr>
          ${pick && html`<th scope="col"><input class="pick" type="checkbox" aria-label="Select all rows" data-pick-all /></th>`}
          ${columns.map(heading)}
        </tr>
      </thead>
      <tbody>
        ${rows.map(
          ({ cells, sort = {}, group = "", id = "" }) =>
            html`<tr data-group="${group}" ${Object.entries(sort).map(([name, value]) => ` data-${name}="${value}"`)}>
              ${pick && html`<td><input class="pick" type="checkbox" aria-label="Select ${id}" data-pick /></td>`}
              ${cells.map((cell, i) => html`<td class="${cx(columns[i].end && "end num")}">${cell}</td>`)}
            </tr>`,
        )}
      </tbody>
    </table>
  </div>`;

export const dataTable = ({ tools, size = 8, noun, ...options }) =>
  html`<section class="card" data-table data-size="${size}" data-noun="${noun}">
    <div class="table-tools">${tools}</div>
    ${table(options)}
    <div data-table-empty hidden>
      ${empty({
        title: `No ${noun} found`,
        text: "Try a different word or clear the filters.",
        actions: button("Clear filters", { look: "soft", attrs: "data-table-clear" }),
      })}
    </div>
    <footer class="table-foot">
      <p class="small faint" data-table-count aria-live="polite"></p>
      <nav class="pager" aria-label="Pages" data-table-pager></nav>
    </footer>
    ${
      options.pick &&
      html`<div class="bulk" data-bulk hidden>
      <span data-bulk-count></span>
      ${button("Export", { look: "ghost", before: "download", className: "small", attrs: 'data-toast="Export started"' })}
      ${button("Clear", { look: "soft", className: "small", attrs: "data-bulk-clear" })}
    </div>`
    }
  </section>`;
