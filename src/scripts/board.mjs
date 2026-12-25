import { $, $$ } from "./dom.mjs";

const board = $("[data-board]");

if (board) {
  const lanes = $$(".lane", board);
  let held = null;

  const count = () => lanes.forEach((lane) => ($("[data-lane-count]", lane).textContent = $$(".task", lane).length));

  const below = (list, y) =>
    $$(".task:not(.held)", list).find((task) => {
      const { top, height } = task.getBoundingClientRect();
      return y < top + height / 2;
    });

  board.addEventListener("dragstart", (event) => {
    held = event.target.closest(".task");
    if (!held) return;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", held.id);
    requestAnimationFrame(() => held?.classList.add("held"));
  });

  board.addEventListener("dragover", (event) => {
    const list = event.target.closest(".lane")?.querySelector("ul");
    if (!held || !list) return;

    event.preventDefault();
    $$(".over", board).forEach((item) => item !== list && item.classList.remove("over"));
    list.classList.add("over");
    list.insertBefore(held, below(list, event.clientY) ?? null);
  });

  board.addEventListener("drop", (event) => event.preventDefault());

  board.addEventListener("dragend", () => {
    held?.classList.remove("held");
    held = null;
    $$(".over", board).forEach((item) => item.classList.remove("over"));
    count();
  });

  board.addEventListener("click", ({ target }) => {
    const button = target.closest("[data-move-to]");
    if (!button) return;

    $("ul", lanes[Number(button.dataset.moveTo)]).append(button.closest(".task"));
    count();
  });

  count();
}
