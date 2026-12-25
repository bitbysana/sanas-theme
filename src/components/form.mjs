import { icon } from "../lib/icons.mjs";
import { iconButton } from "./button.mjs";
import { html, slug } from "../lib/html.mjs";

export const field = (
  label,
  {
    type = "text",
    value = "",
    placeholder = "",
    hint,
    before,
    options,
    rows,
    required,
    id = slug(label),
    attrs = "",
  } = {},
) => {
  const shared = html`class="input" id="${id}" name="${id}" ${hint && `aria-describedby="${id}-hint"`} ${required && "required"} ${attrs}`;

  const control = options
    ? html`<select ${shared}>
        ${options.map((option) => html`<option ${option === value && "selected"}>${option}</option>`)}
      </select>`
    : rows
      ? html`<textarea ${shared} rows="${rows}" placeholder="${placeholder}">${value}</textarea>`
      : html`<input ${shared} type="${type}" value="${value}" placeholder="${placeholder}" />`;

  const reveal =
    type === "password" && iconButton("eye", "Show password", { attrs: `data-reveal="${id}" aria-pressed="false"` });

  return html`<div class="field">
    <label for="${id}">${label}</label>
    ${
      before || reveal
        ? html`<div class="with-icon">${before && icon(before, { size: 18 })}${control}${reveal}</div>`
        : control
    }
    ${hint && html`<p class="hint" id="${id}-hint">${hint}</p>`}
  </div>`;
};

export const search = (label, attrs = "") =>
  html`<div class="with-icon">
    ${icon("search", { size: 18 })}
    <input class="input" type="search" placeholder="${label}" aria-label="${label}" ${attrs} />
  </div>`;

export const choice = (label, { type = "checkbox", name = slug(label), checked, attrs = "" } = {}) =>
  html`<label class="choice"
    ><input type="${type}" name="${name}" ${checked && "checked"} ${attrs} /><span>${label}</span></label
  >`;

export const toggle = (label, detail, checked = false) =>
  html`<label class="toggle">
    <span>
      <span class="strong">${label}</span>
      ${detail && html`<span class="small faint" style="display: block">${detail}</span>`}
    </span>
    <input type="checkbox" role="switch" name="${slug(label)}" ${checked && "checked"} />
  </label>`;

export const option = (title, detail, { name, checked, end } = {}) =>
  html`<label class="option">
    <input type="radio" name="${name}" value="${slug(title)}" ${checked && "checked"} />
    <span class="grow">
      <span class="strong">${title}</span>
      <span class="small" style="display: block">${detail}</span>
    </span>
    ${end && html`<span class="strong">${end}</span>`}
  </label>`;

export const stepper = (value, label, attrs = "") =>
  html`<div class="stepper" data-stepper ${attrs}>
    ${iconButton("minus", `One less ${label}`, { size: 16, attrs: 'data-step="-1"' })}
    <output class="num" aria-label="Quantity of ${label}">${value}</output>
    ${iconButton("plus", `One more ${label}`, { size: 16, attrs: 'data-step="1"' })}
  </div>`;
