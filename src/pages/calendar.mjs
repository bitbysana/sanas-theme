import { html, json } from "../lib/html.mjs";
import { button, dialog, field, iconButton, pageHead } from "../components/index.mjs";

const events = [
  { day: 2, name: "Team breakfast", time: "9:00", tone: "good" },
  { day: 5, name: "Photo shoot", time: "11:00" },
  { day: 5, name: "Call with Clara", time: "15:00", tone: "warn" },
  { day: 9, name: "Stock count", time: "all day", tone: "bad" },
  { day: 12, name: "Winter sale", time: "all day" },
  { day: 16, name: "Budget review", time: "14:00", tone: "warn" },
  { day: 18, name: "Design review", time: "10:00" },
  { day: 23, name: "Lunch with June", time: "12:30", tone: "good" },
  { day: 26, name: "Send invoices", time: "9:30", tone: "bad" },
];

export default {
  title: "Calendar",
  body: html`
    ${pageHead({
      title: "Calendar",
      note: "Meetings, launches and days off",
      actions: button("New event", { look: "solid", before: "plus", attrs: 'data-dialog-open="new-event"' }),
    })}

    <section class="card" data-calendar='${json(events)}'>
      <header class="card-head">
        <h2 data-calendar-title aria-live="polite"></h2>
        <div class="row">
          ${button("Today", { className: "small", attrs: 'data-calendar-move="0"' })}
          <div class="row" style="gap: 0">
            ${iconButton("left", "Month before", { attrs: 'data-calendar-move="-1"' })}
            ${iconButton("right", "Next month", { attrs: 'data-calendar-move="1"' })}
          </div>
        </div>
      </header>
      <div class="month">
        ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => html`<span class="weekday">${day}</span>`)}
      </div>
    </section>

    ${dialog(
      "new-event",
      "New event",
      html`<form class="stack" data-form="Event added" data-reset>
        ${field("Event name", { required: true, placeholder: "Coffee with the team" })}
        <div class="pair">
          ${field("Date", { type: "date", required: true, id: "event-date" })} ${field("Time", { type: "time", id: "event-time" })}
        </div>
        <div class="dialog-foot">
          ${button("Cancel", { attrs: "data-dialog-close" })} ${button("Add event", { look: "solid", type: "submit" })}
        </div>
      </form>`,
    )}
  `,
};
