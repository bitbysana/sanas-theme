import { me } from "../data/people.mjs";
import { icon } from "../lib/icons.mjs";
import { html, slug } from "../lib/html.mjs";
import { badge, button, card, face, field, glyph, meter, pageHead, toggle } from "../components/index.mjs";

const profile = html`<form class="stack" data-form="Profile saved">
  ${card({
    title: "Profile",
    note: "This is what your team sees",
    body: html`<div class="stack">
      <div class="row wide wrap">
        ${face(me, 84, true)}
        <div class="row">
          ${button("Change photo", { className: "small", before: "upload", attrs: 'data-toast="Choose a new photo"' })}
          ${button("Remove", { look: "ghost", className: "small", attrs: 'data-toast="Photo removed"' })}
        </div>
      </div>
      <div class="pair">${field("Full name", { value: me.name, required: true })} ${field("Job", { value: me.role })}</div>
      <div class="pair">
        ${field("Email", { type: "email", value: me.email, required: true, before: "mail" })}
        ${field("Language", { options: ["English", "Arabic", "French", "Urdu"] })}
      </div>
      ${field("About you", { rows: 3, value: "I plan what we build next and talk to customers every week." })}
    </div>`,
  })}
  <div class="row" style="justify-content: end">
    ${button("Cancel", { type: "reset" })} ${button("Save changes", { look: "solid", type: "submit" })}
  </div>
</form>`;

const alerts = html`<form class="stack" data-form="Choices saved">
  ${card({
    title: "Notifications",
    note: "Choose what we tell you about",
    body: html`<div class="rows">
      ${toggle("New orders", "As soon as somebody buys something", true)}
      ${toggle("Low stock", "When fewer than ten items are left", true)}
      ${toggle("Messages", "When a customer writes to you", true)}
      ${toggle("Weekly summary", "Every Monday morning by email")}
      ${toggle("Product news", "New features, about once a month")}
    </div>`,
  })}
  <div class="row" style="justify-content: end">${button("Save choices", { look: "solid", type: "submit" })}</div>
</form>`;

const security = html`<div class="stack">
  ${card({
    title: "Change password",
    body: html`<form class="stack" data-form="Password changed" data-reset>
      ${field("Current password", { type: "password", required: true })}
      <div class="pair">
        ${field("New password", { type: "password", required: true, hint: "At least 10 characters", attrs: 'minlength="10"' })}
        ${field("Repeat new password", { type: "password", required: true, attrs: 'data-match="new-password"' })}
      </div>
      <div>${button("Change password", { look: "solid", type: "submit" })}</div>
    </form>`,
  })}
  ${card({
    title: "Signed-in devices",
    body: html`<ul class="rows">
      ${[
        ["Laptop, Lisbon", "Active now", true],
        ["Phone, Lisbon", "2 hours ago"],
        ["Tablet, Porto", "9 November"],
      ].map(
        ([name, time, now]) =>
          html`<li class="row">
            ${glyph(now ? "globe" : "clock", now ? "good" : "")}
            <p class="grow"><span class="strong">${name}</span><br /><span class="small faint">${time}</span></p>
            ${now ? badge("This one", "good") : button("Sign out", { look: "danger", className: "small", attrs: 'data-toast="Signed out"' })}
          </li>`,
      )}
    </ul>`,
  })}
</div>`;

const plan = html`<div class="stack">
  <section class="banner stack tight">
    <h2>Studio plan</h2>
    <p>$24 a month. The next payment is on 1 January 2027.</p>
    <div class="row wrap">${button("Change plan", { look: "light", href: "pricing.html" })}</div>
  </section>
  ${card({
    title: "What you use",
    body: html`<div class="stack">
      ${[
        ["Team members", "8 of 10", 80],
        ["Storage", "31 of 100 GB", 31],
        ["Emails this month", "6,200 of 20,000", 31],
      ].map(
        ([name, text, value]) =>
          html`<div class="stack snug">
            <p class="row between"><span class="strong">${name}</span><span class="num">${text}</span></p>
            ${meter(value, name)}
          </div>`,
      )}
    </div>`,
  })}
</div>`;

const tabs = [
  ["Profile", "user", profile],
  ["Notifications", "bell", alerts],
  ["Security", "shield", security],
  ["Plan", "card", plan],
];

export default {
  title: "Settings",
  body: html`
    ${pageHead({ title: "Settings" })}

    <div class="grid">
      <div class="s-3">
        <div class="side-nav" role="tablist" aria-label="Settings">
          ${tabs.map(
            ([name, symbol], i) =>
              html`<button type="button" role="tab" id="tab-${slug(name)}" aria-controls="panel-${slug(name)}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">
                ${icon(symbol)}${name}
              </button>`,
          )}
        </div>
      </div>
      <div class="s-9">
        ${tabs.map(
          ([name, , body], i) =>
            html`<div role="tabpanel" id="panel-${slug(name)}" aria-labelledby="tab-${slug(name)}" ${i > 0 && "hidden"}>${body}</div>`,
        )}
      </div>
    </div>
  `,
};
