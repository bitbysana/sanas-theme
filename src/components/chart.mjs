import { html, json } from "../lib/html.mjs";

export const chart = (label, config, height = 260) =>
  html`<div class="chart" style="--height: ${height}px" role="img" aria-label="${label}" data-chart='${json(config)}'></div>`;

export const spark = (label, values, tone = 1) =>
  html`<div class="chart spark" role="img" aria-label="${label}" data-chart='${json({ kind: "spark", values, tone })}'></div>`;

export const key = (items) =>
  html`<ul class="key">
    ${items.map(
      ([label, tone, value]) =>
        html`<li><span class="swatch" style="--tone: var(--chart-${tone})"></span>${label}${value && html` <b class="strong num">${value}</b>`}</li>`,
    )}
  </ul>`;
