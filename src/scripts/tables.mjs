import { $, $$, make } from "./dom.mjs";

const arrow = (side) =>
  `<svg class="icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${side < 0 ? "M14.5 6l-6 6 6 6" : "M9.5 6l6 6-6 6"}" /></svg>`;

$$("[data-table]").forEach((box) => {
  const body = $("tbody", box);
  const rows = $$("tr", body);
  const size = Number(box.dataset.size);
  const noun = box.dataset.noun;

  const words = $("[data-table-search]", box);
  const groups = $$("[data-table-group]", box);
  const pager = $("[data-table-pager]", box);
  const count = $("[data-table-count]", box);
  const blank = $("[data-table-empty]", box);
  const bulk = $("[data-bulk]", box);
  const all = $("[data-pick-all]", box);

  let page = 1;
  let group = "";
  let order = null;

  const picks = () => rows.filter((row) => $("[data-pick]", row)?.checked);

  const paintPicks = () => {
    if (!bulk) return;
    const picked = picks();
    const visible = rows.filter((row) => !row.hidden);
    const visiblePicked = visible.filter((row) => picked.includes(row));

    rows.forEach((row) => row.toggleAttribute("data-picked", picked.includes(row)));
    all.checked = visible.length > 0 && visiblePicked.length === visible.length;
    all.indeterminate = visiblePicked.length > 0 && !all.checked;
    bulk.hidden = !picked.length;
    $("[data-bulk-count]", bulk).textContent = `${picked.length} selected`;
  };

  const goto = (next) => {
    page = next;
    paint();
  };

  const pageButton = (label, target, { current, disabled, html } = {}) => {
    const button = make("button", "", String(label));
    if (html) button.innerHTML = html;
    button.type = "button";
    button.disabled = Boolean(disabled);
    button.setAttribute("aria-label", typeof label === "number" ? `Page ${label}` : label);
    if (current) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => goto(target));
    return button;
  };

  const paint = () => {
    const needle = words?.value.trim().toLowerCase() ?? "";
    const found = rows.filter(
      (row) => (!group || row.dataset.group === group) && row.textContent.toLowerCase().includes(needle),
    );
    const pages = Math.max(1, Math.ceil(found.length / size));
    page = Math.min(page, pages);

    const start = (page - 1) * size;
    const visible = new Set(found.slice(start, start + size));
    rows.forEach((row) => (row.hidden = !visible.has(row)));

    blank.hidden = found.length > 0;
    $(".table-scroll", box).hidden = !found.length;
    pager.parentElement.hidden = !found.length;
    count.textContent = `${start + 1} to ${start + visible.size} of ${found.length} ${noun}`;

    pager.replaceChildren(
      pageButton("Previous page", page - 1, { disabled: page === 1, html: arrow(-1) }),
      ...Array.from({ length: pages }, (_, i) => pageButton(i + 1, i + 1, { current: page === i + 1 })),
      pageButton("Next page", page + 1, { disabled: page === pages, html: arrow(1) }),
    );
    paintPicks();
  };

  const setGroup = (button) => {
    group = button.dataset.tableGroup;
    groups.forEach((item) => item.setAttribute("aria-pressed", item === button));
    goto(1);
  };

  words?.addEventListener("input", () => goto(1));
  groups.forEach((button) => button.addEventListener("click", () => setGroup(button)));

  $("[data-table-clear]", box)?.addEventListener("click", () => {
    if (words) words.value = "";
    if (groups.length) setGroup(groups[0]);
    else goto(1);
  });

  $$("[data-sort]", box).forEach((button) =>
    button.addEventListener("click", () => {
      const name = button.dataset.sort;
      order = { name, up: order?.name === name ? !order.up : true };

      $$("th", box).forEach((head) => head.removeAttribute("aria-sort"));
      button.closest("th").setAttribute("aria-sort", order.up ? "ascending" : "descending");

      rows.sort((a, b) => {
        const result = a.dataset[name].localeCompare(b.dataset[name], "en", { numeric: true });
        return order.up ? result : -result;
      });
      body.append(...rows);
      goto(1);
    }),
  );

  all?.addEventListener("change", () => {
    rows.filter((row) => !row.hidden).forEach((row) => ($("[data-pick]", row).checked = all.checked));
    paintPicks();
  });

  body.addEventListener("change", paintPicks);

  $("[data-bulk-clear]", box)?.addEventListener("click", () => {
    rows.forEach((row) => ($("[data-pick]", row).checked = false));
    paintPicks();
  });

  paint();
});
