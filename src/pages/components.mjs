import { html } from "../lib/html.mjs";
import { people, who } from "../data/people.mjs";
import { icon, iconNames } from "../lib/icons.mjs";
import {
  badge,
  button,
  card,
  choice,
  delta,
  dialog,
  face,
  faces,
  field,
  fold,
  glyph,
  iconButton,
  menu,
  meter,
  note,
  option,
  pageHead,
  person,
  rating,
  segments,
  stepper,
  toggle,
} from "../components/index.mjs";

const colours = [
  ["Accent", "--accent"],
  ["Soft accent", "--accent-soft"],
  ["Text", "--text"],
  ["Surface", "--surface"],
  ["Background", "--bg"],
  ["Chart 1", "--chart-1"],
  ["Chart 2", "--chart-2"],
  ["Chart 3", "--chart-3"],
  ["Chart 4", "--chart-4"],
];

const show = (...items) => html`<div class="showcase">${items}</div>`;

export default {
  title: "Components",
  about: "Every building block of Sana's Theme on one page",
  body: html`
    ${pageHead({ title: "Components", note: "Every building block of the theme, ready to copy" })}

    <div class="grid">
      ${card({
        title: "Colours",
        body: html`<ul class="tiles" style="--tile: 120px">
          ${colours.map(
            ([name, token]) =>
              html`<li class="token"><i style="--tone: var(${token})"></i><span><span class="strong">${name}</span><br /><span class="faint">${token}</span></span></li>`,
          )}
        </ul>`,
      })}
      ${card({
        title: "Buttons",
        className: "s-7",
        body: html`<div class="stack">
          ${show(
            button("Solid", { look: "solid" }),
            button("Soft", { look: "soft" }),
            button("Plain"),
            button("Ghost", { look: "ghost" }),
            button("Danger", { look: "danger" }),
          )}
          ${show(
            button("With icon", { look: "solid", before: "plus" }),
            button("Small", { look: "soft", className: "small" }),
            button("Disabled", { attrs: "disabled" }),
            button("Saving", { look: "solid", attrs: "disabled data-busy" }),
            iconButton("heart", "Save", { attrs: 'aria-pressed="false" data-like' }),
            iconButton("bell", "Alerts", { className: "tip", attrs: 'data-tip="A small hint"' }),
          )}
          ${show(segments(["Day", "Week", "Month"], { label: "Example", attrs: "data-filter", item: () => 'data-value=""' }))}
        </div>`,
      })}
      ${card({
        title: "Badges and people",
        className: "s-5",
        body: html`<div class="stack">
          ${show(
            badge("Neutral"),
            badge("Accent", "accent"),
            badge("Paid", "good", true),
            badge("Waiting", "warn", true),
            badge("Late", "bad", true),
            badge("Shipped", "info", true),
          )}
          ${show(face(who.lina, 28, true), face(who.lina, 40, true), face(who.lina, 56, true), faces(people.slice(4, 9), 40))}
          ${show(person(who.dev, who.dev.email), rating(4.8, 214), delta(12.4), delta(-3.1))}
        </div>`,
      })}
      ${card({
        title: "Fields",
        className: "s-7",
        body: html`<form class="stack" data-form="Looks good">
          <div class="pair">
            ${field("Name", { required: true, placeholder: "Your name" })}
            ${field("Email", { type: "email", required: true, before: "mail", placeholder: "you@example.com" })}
          </div>
          <div class="pair">
            ${field("Size", { options: ["Small", "Medium", "Large"], value: "Medium" })}
            ${field("Password", { type: "password", hint: "At least 10 characters", attrs: 'minlength="10"' })}
          </div>
          ${field("Message", { rows: 3, placeholder: "Write something" })}
          <div>${button("Check the form", { look: "solid", type: "submit" })}</div>
        </form>`,
      })}
      ${card({
        title: "Choices",
        className: "s-5",
        body: html`<div class="stack">
          ${show(
            choice("Tick me", { checked: true }),
            choice("Or not"),
            choice("One", { type: "radio", name: "pick-one", checked: true }),
            choice("Two", { type: "radio", name: "pick-one" }),
          )}
          ${toggle("Dark coffee", "Turn it on in the morning", true)}
          ${option("Standard delivery", "Arrives in 3 to 5 days", { name: "demo-option", checked: true, end: "Free" })}
          ${option("Fast delivery", "Arrives tomorrow", { name: "demo-option", end: "$12" })}
          <div>${stepper(2, "example")}</div>
        </div>`,
      })}
      ${card({
        title: "Notes",
        className: "s-6",
        body: html`<div class="stack tight">
          ${note("Your trial ends in 9 days.")} ${note("The product is live.", "good")} ${note("Only three items are left.", "warn")}
          ${note("The payment did not go through.", "bad")}
        </div>`,
      })}
      ${card({
        title: "Progress and symbols",
        className: "s-6",
        body: html`<div class="stack">
          ${meter(72, "Example progress")} ${meter(48, "Second example", 2)} ${meter(24, "Third example", 3)}
          ${show(glyph("spark"), glyph("done", "good"), glyph("clock", "warn"), glyph("alert", "bad"), glyph("info", "info"))}
        </div>`,
      })}
      ${card({
        title: "Things that open",
        className: "s-6",
        body: html`<div class="stack">
          ${show(
            menu(
              button("Open menu", {
                after: "chevron",
                attrs: 'aria-haspopup="menu" aria-expanded="false" data-menu-open',
              }),
              [
                { label: "Edit", icon: "edit" },
                { label: "Copy", icon: "copy" },
                "-",
                { label: "Delete", icon: "trash", risky: true },
              ],
              { label: "Example" },
            ),
            button("Open window", { attrs: 'data-dialog-open="example"' }),
            button("Show message", { attrs: 'data-toast="Hello from the corner"' }),
          )}
          <div class="rows">
            ${fold("What is inside?", "A short answer that you can open and close.", true)} ${fold("Can I add more?", "As many as you like.")}
          </div>
        </div>`,
      })}
      ${card({
        title: "Text",
        className: "s-6",
        body: html`<div class="stack tight">
          <p class="title">Page title</p>
          <h2>Section title</h2>
          <p>Body text is calm and easy to read. <a class="link" href="help.html">Links look like this</a>, and <span class="strong">strong words</span> stand out.</p>
          <p class="small faint">Small text is for dates and details.</p>
        </div>`,
      })}
      ${card({
        title: "Icons",
        note: `${iconNames.length} icons, drawn on a 24 pixel grid`,
        body: html`<ul class="icon-wall">
          ${iconNames.map((name) => html`<li>${icon(name, { size: 24 })}${name}</li>`)}
        </ul>`,
      })}
    </div>

    ${dialog(
      "example",
      "Delete this product?",
      html`<p>The product disappears from the shop. You can bring it back within 30 days.</p>
        <div class="dialog-foot">
          ${button("Keep it", { attrs: "data-dialog-close" })} ${button("Delete", { look: "danger", attrs: 'data-dialog-close data-toast="Product deleted"' })}
        </div>`,
    )}
  `,
};
