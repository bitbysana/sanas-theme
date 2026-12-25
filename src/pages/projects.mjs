import { html } from "../lib/html.mjs";
import { who } from "../data/people.mjs";
import { badge, button, card, chart, dialog, faces, field, glyph, key, meter, pageHead } from "../components/index.mjs";

const projects = [
  [
    "Winter campaign",
    "Photos, emails and a landing page for the December sale",
    "star",
    "",
    78,
    "On track",
    "good",
    [who.clara, who.elif, who.lina],
    "12 Dec",
  ],
  [
    "Checkout refresh",
    "Fewer steps, clearer delivery costs and saved addresses",
    "card",
    "good",
    54,
    "On track",
    "good",
    [who.bilal, who.hana],
    "20 Dec",
  ],
  [
    "Customer survey",
    "Ask 500 customers what they would like to see next",
    "chat",
    "info",
    32,
    "At risk",
    "warn",
    [who.lina, who.farah, who.dev],
    "8 Jan",
  ],
  [
    "Warehouse move",
    "Move stock to the new building without closing the shop",
    "truck",
    "warn",
    91,
    "On track",
    "good",
    [who.idris, who.george, who.kofi, who.june],
    "30 Nov",
  ],
  [
    "Supplier review",
    "Compare prices and delivery times for the top ten items",
    "layers",
    "bad",
    12,
    "Late",
    "bad",
    [who.george, who.june],
    "2 Dec",
  ],
];

export default {
  title: "Projects",
  body: html`
    ${pageHead({
      title: "Projects",
      note: "Five projects are active this month",
      actions: button("New project", { look: "solid", before: "plus", attrs: 'data-dialog-open="new-project"' }),
    })}

    <div class="stack">
      <div class="tiles" style="--tile: 330px">
        ${projects.map(
          ([name, about, icon, tone, done, state, stateTone, team, due]) =>
            html`<article class="card pad stack">
              <div class="row between top">${glyph(icon, tone)}${badge(state, stateTone, true)}</div>
              <div class="stack snug">
                <h2>${name}</h2>
                <p>${about}</p>
              </div>
              <div class="stack snug" style="margin-top: auto">
                <p class="row between small"><span>Progress</span><span class="strong num">${done}%</span></p>
                ${meter(done, `${name} progress`)}
              </div>
              <div class="row between">${faces(team)}<span class="small faint">Due ${due}</span></div>
            </article>`,
        )}
        <button class="card pad stack" type="button" style="place-content: center; justify-items: center; min-height: 240px; box-shadow: none; background: var(--accent-soft)" data-dialog-open="new-project">
          ${glyph("plus")}<span class="strong">Start a new project</span>
        </button>
      </div>

      ${card({
        title: "Hours by team",
        note: "Planned and spent, last six weeks",
        action: key([
          ["Planned", "mute"],
          ["Spent", 1],
        ]),
        body: chart(
          "Bar chart of planned and spent hours over six weeks",
          {
            kind: "bars",
            suffix: "h",
            labels: ["Week 43", "Week 44", "Week 45", "Week 46", "Week 47", "Week 48"],
            series: [
              { name: "Planned", tone: "mute", values: [180, 190, 210, 200, 220, 205] },
              { name: "Spent", tone: 1, values: [164, 201, 196, 214, 188, 172] },
            ],
          },
          260,
        ),
      })}
    </div>

    ${dialog(
      "new-project",
      "New project",
      html`<form class="stack" data-form="Project created" data-reset>
        ${field("Project name", { placeholder: "Spring collection", required: true })}
        ${field("What is it about?", { rows: 3, id: "project-about" })}
        <div class="pair">
          ${field("Owner", { options: Object.values(who).map(({ name }) => name) })}
          ${field("Due date", { type: "date", required: true })}
        </div>
        <div class="dialog-foot">
          ${button("Cancel", { attrs: "data-dialog-close" })} ${button("Create project", { look: "solid", type: "submit" })}
        </div>
      </form>`,
    )}
  `,
};
