import { icon } from "../lib/icons.mjs";
import { html, cx } from "../lib/html.mjs";

export const badge = (label, tone = "", dot = false) =>
  html`<span class="${cx("badge", tone, dot && "dot")}">${label}</span>`;

export const face = (person, size = 36, named = false) =>
  html`<img class="face" style="--face: ${size}px" src="images/avatars/${person.id}.svg" alt="${named ? person.name : ""}" width="${size}" height="${size}" />`;

export const faces = (people, size = 30) =>
  html`<div class="faces">${people.map((person) => face(person, size, true))}</div>`;

export const person = (who, detail, size = 38) =>
  html`<div class="person">
    ${face(who, size)}
    <div class="grow">
      <p class="strong truncate">${who.name}</p>
      <p class="small faint truncate">${detail}</p>
    </div>
  </div>`;

export const glyph = (name, tone = "") => html`<span class="${cx("glyph", tone)}">${icon(name)}</span>`;

export const card = ({ title, note, action, className = "", body, flush = false }) =>
  html`<section class="${cx("card", className)}">
    ${
      title &&
      html`<header class="card-head">
      <div>
        <h2>${title}</h2>
        ${note && html`<p>${note}</p>`}
      </div>
      ${action}
    </header>`
    }
    ${flush ? body : html`<div class="card-body">${body}</div>`}
  </section>`;

export const pageHead = ({ title, note, back, actions }) =>
  html`<header class="page-head">
    <div>
      ${back && html`<a class="link back" href="${back.href}">${icon("back", { size: 18 })}${back.label}</a>`}
      <h1>${title}</h1>
      ${note && html`<p>${note}</p>`}
    </div>
    ${actions && html`<div class="row wrap">${actions}</div>`}
  </header>`;

export const delta = (value) =>
  html`<span class="${cx("delta", value < 0 && "down")}"
    >${icon(value < 0 ? "down" : "up", { size: 14 })}<span class="sr">${value < 0 ? "Down" : "Up"}</span>${Math.abs(value)}%</span
  >`;

export const meter = (value, label, tone = 1) =>
  html`<div class="meter" role="progressbar" aria-label="${label}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100">
    <span style="--value: ${value}%; --tone: var(--chart-${tone})"></span>
  </div>`;

export const note = (text, tone = "info") =>
  html`<div class="${cx("note", tone)}" role="${tone === "bad" ? "alert" : "status"}">
    ${icon({ info: "info", good: "done", warn: "alert", bad: "alert" }[tone])}
    <p class="grow">${text}</p>
  </div>`;

export const rating = (value, count) =>
  html`<span class="rating" aria-label="Rated ${value} out of 5"
    >${icon("star", { size: 16 })}${value}${count && html` <span class="faint">(${count})</span>`}</span
  >`;

export const pairs = (rows, total) =>
  html`<dl class="pairs">
    ${rows.map(
      ([term, value]) =>
        html`<div>
          <dt>${term}</dt>
          <dd>${value}</dd>
        </div>`,
    )}
    ${
      total &&
      html`<div class="total">
      <dt>${total[0]}</dt>
      <dd class="num">${total[1]}</dd>
    </div>`
    }
  </dl>`;

export const fold = (question, answer, open = false) =>
  html`<details class="fold" ${open && "open"}>
    <summary>${question}${icon("chevron")}</summary>
    <p>${answer}</p>
  </details>`;

export const empty = ({ title, text, actions, image = "empty" }) =>
  html`<div class="empty">
    <img src="images/scenes/${image}.svg" alt="" width="220" height="165" />
    <h2>${title}</h2>
    <p>${text}</p>
    ${actions && html`<div class="row wrap">${actions}</div>`}
  </div>`;
