import { icon } from "../lib/icons.mjs";
import { html, cx } from "../lib/html.mjs";

export const button = (
  label,
  { look = "plain", href, before, after, type = "button", className = "", attrs = "" } = {},
) => {
  const inner = html`${before && icon(before, { size: 18 })}${label}${after && icon(after, { size: 18 })}`;
  const name = cx("button", look, className);

  return href
    ? html`<a class="${name}" href="${href}" ${attrs}>${inner}</a>`
    : html`<button class="${name}" type="${type}" ${attrs}>${inner}</button>`;
};

export const iconButton = (name, label, { href, className = "", attrs = "", size = 20 } = {}) => {
  const names = cx("icon-button", className);

  return href
    ? html`<a class="${names}" href="${href}" aria-label="${label}" ${attrs}>${icon(name, { size })}</a>`
    : html`<button class="${names}" type="button" aria-label="${label}" ${attrs}>${icon(name, { size })}</button>`;
};

export const segments = (labels, { active = 0, label, attrs = "", item = () => "" }) =>
  html`<div class="segments" role="group" aria-label="${label}" ${attrs}>
    ${labels.map(
      (text, i) => html`<button type="button" aria-pressed="${i === active}" ${item(text, i)}>${text}</button>`,
    )}
  </div>`;
