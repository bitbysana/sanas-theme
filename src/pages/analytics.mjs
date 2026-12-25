import { html, json } from "../lib/html.mjs";
import { card, chart, delta, key, meter, pageHead } from "../components/index.mjs";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const week = (phone, computer) => ({
  kind: "bars",
  labels: days,
  series: [
    { name: "Phone", tone: 1, values: phone },
    { name: "Computer", tone: 2, values: computer },
  ],
});

const thisWeek = week([1840, 2010, 1930, 2240, 2620, 3110, 2890], [1420, 1510, 1470, 1390, 1210, 640, 530]);
const lastWeek = week([1650, 1720, 1810, 1960, 2380, 2740, 2510], [1380, 1460, 1400, 1350, 1160, 690, 580]);

const numbers = [
  ["Visitors", "24,810", 9.2],
  ["Pages per visit", "3.8", 4.1],
  ["Time on site", "2m 46s", -1.8],
  ["Orders per 100 visits", "4.9", 0.6],
];

const pages = [
  ["Home", "8,214", 92],
  ["Lagoon chair", "5,130", 64],
  ["All products", "4,022", 51],
  ["Winter sale", "2,871", 37],
  ["Our story", "1,240", 17],
];

const places = [
  ["Portugal", 34],
  ["France", 22],
  ["Japan", 18],
  ["Pakistan", 15],
  ["Ghana", 11],
];

const visits = [2, 1, 1, 2, 4, 7, 9, 8, 9, 10, 11, 12];

const shade = (value) => `color-mix(in srgb, var(--chart-1) ${8 + value * 7}%, var(--surface))`;

export default {
  title: "Analytics",
  body: html`
    ${pageHead({ title: "Analytics", note: "How people find and use the shop" })}

    <div class="grid">
      ${numbers.map(
        ([label, value, change]) =>
          html`<section class="card stat s-6 s-3">
            <h2 class="stat-label">${label}</h2>
            <p class="row"><span class="stat-value num">${value}</span>${delta(change)}</p>
          </section>`,
      )}
      ${card({
        title: "Visits by device",
        note: "Every day of the week",
        className: "s-8",
        action: html`<div class="segments" role="group" aria-label="Week" data-chart-switch="visits">
          <button type="button" aria-pressed="false" data-chart-config='${json(lastWeek)}'>Last week</button>
          <button type="button" aria-pressed="true" data-chart-config='${json(thisWeek)}'>This week</button>
        </div>`,
        body: html`<div id="visits" class="stack">
          ${chart("Bar chart of visits by device for each day of the week", thisWeek, 270)}
          ${key([
            ["Phone", 1],
            ["Computer", 2],
          ])}
        </div>`,
      })}
      ${card({
        title: "Visitors by country",
        className: "s-4",
        body: html`<ul class="stack">
          ${places.map(
            ([name, share]) =>
              html`<li class="stack snug">
                <p class="row between"><span class="strong">${name}</span><span class="num">${share}%</span></p>
                ${meter(share, `Visitors from ${name}`, 2)}
              </li>`,
          )}
        </ul>`,
      })}
      ${card({
        title: "Most visited pages",
        className: "s-5",
        body: html`<ul class="rows">
          ${pages.map(
            ([name, count, share]) =>
              html`<li class="stack snug">
                <p class="row between"><span class="strong">${name}</span><span class="num">${count}</span></p>
                ${meter(share, `Views of ${name}`)}
              </li>`,
          )}
        </ul>`,
      })}
      ${card({
        title: "Busiest hours",
        note: "Darker squares mean more visits",
        className: "s-7",
        body: html`<div class="table-scroll" tabindex="0" role="region" aria-label="Visits by day and hour">
          <table style="width: 100%; min-width: 460px; border-spacing: 4px; table-layout: fixed">
            <caption class="sr">Visits by day and hour, in hundreds</caption>
            <thead>
              <tr>
                <th scope="col" style="width: 44px"><span class="sr">Day</span></th>
                ${visits.map((_, i) => html`<th class="small faint" scope="col" style="font-weight: 500">${String(i * 2).padStart(2, "0")}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${days.map(
                (day, d) =>
                  html`<tr>
                    <th class="small faint" scope="row" style="font-weight: 500; text-align: left">${day}</th>
                    ${visits.map((base, h) => {
                      const value = Math.max(
                        0,
                        Math.min(12, base + ((d * 3 + h * 5) % 4) - 2 - (d > 4 && h < 5 ? 2 : 0)),
                      );
                      return html`<td style="height: 30px; border-radius: 7px; background: ${shade(value)}" title="${day} ${h * 2}:00, ${value * 100} visits"><span class="sr">${value}</span></td>`;
                    })}
                  </tr>`,
              )}
            </tbody>
          </table>
        </div>`,
      })}
    </div>
  `,
};
