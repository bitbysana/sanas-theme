import { $, $$, make } from "./dom.mjs";

const inbox = $("[data-inbox]");

if (inbox) {
  const talks = JSON.parse(inbox.dataset.inbox);
  const log = $(".talk-log", inbox);
  const form = $(".composer", inbox);
  const buttons = $$("[data-talk]", inbox);

  let current = buttons[0].dataset.talk;

  const add = ({ mine, text }) => {
    log.append(make("p", mine ? "bubble mine" : "bubble", text));
    log.scrollTop = log.scrollHeight;
  };

  const open = (id) => {
    const { name, role, lines } = talks[id];
    current = id;

    buttons.forEach((button) => {
      const active = button.dataset.talk === id;
      button.toggleAttribute("aria-current", active);
      if (active) $(".unread", button)?.remove();
    });

    $("[data-talk-name]", inbox).textContent = name;
    $("[data-talk-role]", inbox).textContent = role;
    $("[data-talk-face]", inbox).src = `images/avatars/${id}.svg`;
    log.replaceChildren(make("time", "", "Today"));
    lines.forEach(add);
  };

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      open(button.dataset.talk);
      inbox.dataset.open = "";
    }),
  );

  $("[data-talk-back]", inbox).addEventListener("click", () => delete inbox.dataset.open);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = form.message.value.trim();
    if (!text) return;

    const line = { mine: true, text };
    talks[current].lines.push(line);
    add(line);
    form.reset();
  });

  $("[data-talk-search]", inbox).addEventListener("input", ({ target }) => {
    const words = target.value.trim().toLowerCase();
    buttons.forEach((button) => {
      button.parentElement.hidden = !button.textContent.toLowerCase().includes(words);
    });
  });

  open(current);
}
