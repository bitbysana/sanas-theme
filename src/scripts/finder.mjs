import { $, $$, on } from "./dom.mjs";

const dialog = $("[data-finder]");

if (dialog) {
  const input = $("input", dialog);
  const links = $$("a", dialog);
  const none = $("p", dialog);

  let active = 0;

  const shown = () => links.filter((link) => !link.hidden);

  const mark = () => {
    links.forEach((link) => link.removeAttribute("aria-selected"));
    const link = shown()[active];
    link?.setAttribute("aria-selected", "true");
    link?.scrollIntoView({ block: "nearest" });
  };

  const filter = () => {
    const words = input.value.trim().toLowerCase();
    links.forEach((link) => (link.hidden = !link.textContent.toLowerCase().includes(words)));
    none.hidden = shown().length > 0;
    active = 0;
    mark();
  };

  const open = () => {
    if (dialog.open) return;
    input.value = "";
    dialog.showModal();
    filter();
    input.focus();
  };

  input.addEventListener("input", filter);

  input.addEventListener("keydown", (event) => {
    const count = shown().length;
    if (event.key === "Enter") shown()[active]?.click();
    if (!count || !["ArrowDown", "ArrowUp"].includes(event.key)) return;

    event.preventDefault();
    active = (active + (event.key === "ArrowDown" ? 1 : -1) + count) % count;
    mark();
  });

  on("click", "[data-finder-open]", open);

  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    open();
  });
}
