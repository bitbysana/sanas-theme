import { $, $$, on, toast } from "./dom.mjs";

const root = document.documentElement;

const paintTheme = () => {
  const dark = root.dataset.theme === "dark";
  $$("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", dark ? "Use light mode" : "Use dark mode");
  });
};

on("click", "[data-theme-toggle]", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("sana-theme", root.dataset.theme);
  paintTheme();
});

const paintRail = () =>
  $("[data-rail-toggle]")?.setAttribute(
    "aria-label",
    root.dataset.rail === "slim" ? "Expand the menu" : "Collapse the menu",
  );

on("click", "[data-rail-toggle]", () => {
  root.dataset.rail = root.dataset.rail === "slim" ? "full" : "slim";
  localStorage.setItem("sana-rail", root.dataset.rail);
  paintRail();
});

const opener = $("[data-drawer-open]");

const setDrawer = (open) => {
  if (!opener || (root.dataset.drawer === "open") === open) return;
  root.dataset.drawer = open ? "open" : "closed";
  opener.setAttribute("aria-expanded", open);
  (open ? $(".rail a") : opener).focus();
};

opener?.addEventListener("click", () => setDrawer(true));
on("click", "[data-drawer-close]", () => setDrawer(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDrawer(false);
});

on("click", "[data-dialog-open]", (button) => $(`#${button.dataset.dialogOpen}`).showModal());
on("click", "[data-dialog-close]", (button) => button.closest("dialog").close());

on("click", "dialog", (dialog, event) => {
  if (event.target === dialog) dialog.close();
});

on("click", "[data-toast]", (button) => toast(button.dataset.toast));

on("click", "[data-copy]", async (button) => {
  await navigator.clipboard?.writeText(button.dataset.copy).catch(() => {});
  toast("Copied");
});

on("click", "[data-print]", () => window.print());

on("click", "[aria-pressed][data-like]", (button) => {
  const liked = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", liked);
  toast(liked ? "Saved to your list" : "Removed from your list");
});

const showTab = (tab, focus = true) => {
  const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'));

  tabs.forEach((item) => {
    const active = item === tab;
    item.tabIndex = active ? 0 : -1;
    item.setAttribute("aria-selected", active);
    $(`#${item.getAttribute("aria-controls")}`).hidden = !active;
  });

  if (focus) tab.focus();
};

on("click", '[role="tab"]', (tab) => showTab(tab));

on("keydown", '[role="tab"]', (tab, event) => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!step) return;

  event.preventDefault();
  const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'));
  showTab(tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length]);
});

paintTheme();
paintRail();
