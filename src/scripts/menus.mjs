import { $, $$, on } from "./dom.mjs";

let current = null;

const close = (refocus = false) => {
  if (!current) return;
  const { list, button } = current;

  current = null;
  list.hidden = true;
  list.classList.remove("fixed");
  list.removeAttribute("style");
  button.setAttribute("aria-expanded", "false");
  if (refocus) button.focus();
};

const place = (list, button) => {
  if (!button.closest(".table-scroll")) return;

  const spot = button.getBoundingClientRect();
  list.classList.add("fixed");
  const above = spot.bottom + list.offsetHeight + 16 > innerHeight;
  list.style.top = `${above ? spot.top - list.offsetHeight - 6 : spot.bottom + 6}px`;
  list.style.left = `${Math.max(12, spot.right - list.offsetWidth)}px`;
};

const open = (button) => {
  const list = $(".menu-list", button.closest("[data-menu]"));

  list.hidden = false;
  button.setAttribute("aria-expanded", "true");
  current = { list, button };
  place(list, button);
};

on("click", "[data-menu-open]", (button, event) => {
  const same = current?.button === button;
  close();
  if (same) return;

  open(button);
  if (event.detail === 0) $("a, button", current.list)?.focus();
});

document.addEventListener("click", (event) => {
  if (!current || event.target.closest("[data-menu-open]")) return;
  if (!current.list.contains(event.target) || event.target.closest("a, button")) close();
});

document.addEventListener("keydown", (event) => {
  if (!current) return;
  if (event.key === "Escape") close(true);
  if (event.key === "Tab") close();
  if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;

  event.preventDefault();
  const items = $$("a, button", current.list);
  const step = event.key === "ArrowDown" ? 1 : -1;
  const index = items.indexOf(document.activeElement);
  items[index < 0 && step < 0 ? items.length - 1 : (index + step + items.length) % items.length].focus();
});

document.addEventListener(
  "scroll",
  (event) => {
    if (current?.list.classList.contains("fixed") && !current.list.contains(event.target)) close();
  },
  true,
);
