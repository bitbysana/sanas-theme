import { icon } from "../lib/icons.mjs";
import { iconButton } from "./button.mjs";
import { html, cx } from "../lib/html.mjs";

const entry = (item) => {
  if (item === "-") return "<hr />";

  const inner = html`${item.icon && icon(item.icon, { size: 18 })}${item.label}`;
  const name = item.risky ? 'class="risky"' : "";

  return item.href
    ? html`<a role="menuitem" href="${item.href}" ${name}>${inner}</a>`
    : html`<button role="menuitem" type="button" ${name} ${item.attrs ?? `data-toast="${item.label}: done"`}>${inner}</button>`;
};

export const menu = (trigger, items, { label = "Options", className = "" } = {}) =>
  html`<div class="menu" data-menu>
    ${trigger}
    <div class="${cx("menu-list", className)}" role="menu" aria-label="${label}" hidden>${items.map(entry)}</div>
  </div>`;

export const moreMenu = (label, items) =>
  menu(iconButton("more", label, { attrs: 'aria-haspopup="menu" aria-expanded="false" data-menu-open' }), items, {
    label,
  });

export const dialog = (id, title, body, attrs = "") =>
  html`<dialog id="${id}" aria-labelledby="${id}-title" ${attrs}>
    <header class="dialog-head">
      <h2 id="${id}-title">${title}</h2>
      ${iconButton("x", "Close", { attrs: "data-dialog-close" })}
    </header>
    <div class="dialog-body">${body}</div>
  </dialog>`;
