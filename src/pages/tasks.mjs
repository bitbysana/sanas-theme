import { icon } from "../lib/icons.mjs";
import { who } from "../data/people.mjs";
import { html, slug } from "../lib/html.mjs";
import { badge, button, dialog, faces, field, moreMenu, pageHead } from "../components/index.mjs";

const lanes = [
  [
    "To do",
    [
      ["Write the holiday email", "Marketing", "accent", [who.elif], "28 Nov", 4],
      ["Order more packing tape", "Warehouse", "warn", [who.idris], "30 Nov", 0],
      ["Plan the spring photo shoot", "Design", "info", [who.clara, who.lina], "5 Dec", 2, "plant"],
    ],
  ],
  [
    "In progress",
    [
      ["New product page for the Lagoon chair", "Design", "info", [who.hana, who.clara], "29 Nov", 7, "chair"],
      ["Check delivery prices", "Finance", "good", [who.george], "1 Dec", 1],
    ],
  ],
  [
    "In review",
    [
      ["Shorter checkout form", "Website", "accent", [who.bilal, who.hana, who.dev], "27 Nov", 9],
      ["Answers for common questions", "Support", "bad", [who.farah], "27 Nov", 3],
    ],
  ],
  [
    "Done",
    [
      ["Fix the discount code", "Website", "accent", [who.bilal], "24 Nov", 5],
      ["Thank-you cards", "Marketing", "accent", [who.elif, who.june], "22 Nov", 0, "mug"],
    ],
  ],
];

const task = ([name, group, tone, team, due, comments, image], lane) =>
  html`<li class="task" id="task-${slug(name)}" draggable="true">
    ${image && html`<img src="images/products/${image}.svg" alt="" width="400" height="200" draggable="false" />`}
    <div class="row between">
      ${badge(group, tone)}
      ${moreMenu(
        `Options for ${name}`,
        lanes.flatMap(([title], i) =>
          i === lane ? [] : { label: `Move to ${title}`, icon: "right", attrs: `data-move-to="${i}"` },
        ),
      )}
    </div>
    <h3>${name}</h3>
    <div class="row between">
      ${faces(team, 28)}
      <p class="row small faint">
        ${comments > 0 && html`<span class="row" style="gap: 4px">${icon("chat", { size: 16 })}${comments}</span>`}
        <span class="row" style="gap: 4px">${icon("clock", { size: 16 })}${due}</span>
      </p>
    </div>
  </li>`;

export default {
  title: "Tasks",
  body: html`
    ${pageHead({
      title: "Tasks",
      note: "Drag a card to another column, or use its menu",
      actions: [
        faces([who.clara, who.bilal, who.hana, who.farah], 36),
        button("New task", { look: "solid", before: "plus", attrs: 'data-dialog-open="new-task"' }),
      ],
    })}

    <div class="board" data-board tabindex="0" role="region" aria-label="Task board">
      ${lanes.map(
        ([title, tasks], lane) =>
          html`<section class="lane" aria-label="${title}">
            <header><h2>${title}</h2><span class="badge num" data-lane-count>${tasks.length}</span></header>
            <ul>
              ${tasks.map((item) => task(item, lane))}
            </ul>
          </section>`,
      )}
    </div>

    ${dialog(
      "new-task",
      "New task",
      html`<form class="stack" data-form="Task created" data-reset>
        ${field("Task name", { required: true, placeholder: "Wrap the gift boxes" })}
        <div class="pair">
          ${field("Person", { options: Object.values(who).map(({ name }) => name) })} ${field("Due", { type: "date" })}
        </div>
        <div class="dialog-foot">
          ${button("Cancel", { attrs: "data-dialog-close" })} ${button("Create task", { look: "solid", type: "submit" })}
        </div>
      </form>`,
    )}
  `,
};
