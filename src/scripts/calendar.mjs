import { $, make, on, toast } from "./dom.mjs";

const box = $("[data-calendar]");

if (box) {
  const grid = $(".month", box);
  const heads = [...grid.children];
  const title = $("[data-calendar-title]", box);
  const events = JSON.parse(box.dataset.calendar);
  const today = new Date();

  let shown = new Date(today.getFullYear(), today.getMonth(), 1);

  const stamp = (date) =>
    [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

  const all = events.map(({ day, ...event }) => ({
    ...event,
    date: stamp(new Date(today.getFullYear(), today.getMonth(), day)),
  }));

  const paint = () => {
    const first = new Date(shown);
    first.setDate(1 - ((shown.getDay() + 6) % 7));
    const last = new Date(shown.getFullYear(), shown.getMonth() + 1, 0);
    const count = Math.ceil((((shown.getDay() + 6) % 7) + last.getDate()) / 7) * 7;

    title.textContent = shown.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

    const days = Array.from({ length: count }, (_, i) => {
      const date = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i);
      const cell = make("div", "day");
      cell.classList.toggle("other", date.getMonth() !== shown.getMonth());
      cell.classList.toggle("today", stamp(date) === stamp(today));
      cell.append(make("span", "", String(date.getDate())));

      all
        .filter((event) => event.date === stamp(date))
        .forEach((event) => {
          const button = make("button", `event ${event.tone ?? ""}`, event.name);
          button.type = "button";
          button.addEventListener("click", () => toast(`${event.name}, ${event.time}`));
          cell.append(button);
        });
      return cell;
    });

    grid.replaceChildren(...heads, ...days);
  };

  on("click", "[data-calendar-move]", (button) => {
    const step = Number(button.dataset.calendarMove);
    shown = step
      ? new Date(shown.getFullYear(), shown.getMonth() + step, 1)
      : new Date(today.getFullYear(), today.getMonth(), 1);
    paint();
  });

  $("#new-event form").addEventListener("submit", ({ target }) => {
    const data = Object.fromEntries(new FormData(target));
    if (!data["event-name"] || !data["event-date"]) return;

    all.push({ name: data["event-name"], date: data["event-date"], time: data["event-time"] || "all day" });
    shown = new Date(`${data["event-date"].slice(0, 7)}-01T00:00`);
    paint();
  });

  paint();
}
