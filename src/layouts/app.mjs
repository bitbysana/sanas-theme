import { html } from "../lib/html.mjs";
import { icon } from "../lib/icons.mjs";
import { document } from "./document.mjs";
import { me, who } from "../data/people.mjs";
import { navigation, otherPages } from "../data/navigation.mjs";
import { face, glyph, iconButton, menu } from "../components/index.mjs";

const news = [
  { icon: "bag", tone: "good", text: "New order from Idris Bello", time: "4 minutes ago", href: "orders.html" },
  { icon: "chat", tone: "", text: `${who.clara.name} sent you a message`, time: "1 hour ago", href: "messages.html" },
  { icon: "alert", tone: "warn", text: "Bloom headphones are out of stock", time: "Yesterday", href: "product.html" },
];

const rail = (current) =>
  html`<aside class="rail" id="rail" aria-label="Main menu">
    <a class="brand" href="index.html" aria-label="Sana's Theme, home">
      <img src="images/logo.svg" alt="" width="34" height="34" /><span>Sana's Theme</span>
    </a>
    <nav class="rail-nav" aria-label="Pages">
      ${navigation.map(
        ({ title, links }) =>
          html`<h2>${title}</h2>
            <ul>
              ${links.map(
                (link) =>
                  html`<li>
                    <a href="${link.page}.html" title="${link.label}" ${link.page === current && 'aria-current="page"'}>
                      ${icon(link.icon)}<span>${link.label}</span>
                      ${link.count && html`<span class="count">${link.count}<span class="sr"> new</span></span>`}
                    </a>
                  </li>`,
              )}
            </ul>`,
      )}
    </nav>
    <div class="rail-foot">
      ${face(me, 36)}
      <p>
        <span class="strong">${me.name}</span><br />
        <span class="small faint">${me.role}</span>
      </p>
      ${iconButton("panel", "Collapse the menu", { attrs: "data-rail-toggle" })}
    </div>
  </aside>`;

const topbar = html`<header class="topbar">
  ${iconButton("menu", "Open the menu", {
    className: "only-small",
    attrs: 'data-drawer-open aria-controls="rail" aria-expanded="false"',
  })}
  <button class="finder" type="button" data-finder-open aria-label="Search pages">
    ${icon("search", { size: 18 })}<span>Search pages</span><kbd>Ctrl K</kbd>
  </button>
  ${iconButton("moon", "Use dark mode", { attrs: "data-theme-toggle" })}
  <div class="menu" data-menu>
    <button class="icon-button" type="button" aria-label="Notifications, 3 new" aria-haspopup="true" aria-expanded="false" data-menu-open>
      ${icon("bell")}<span class="dot"></span>
    </button>
    <div class="menu-list news" hidden>
      <header><h2>Notifications</h2><span class="small faint">3 new</span></header>
      ${news.map(
        (item) =>
          html`<a href="${item.href}">
            ${glyph(item.icon, item.tone)}
            <span><p>${item.text}</p><span class="small faint">${item.time}</span></span>
          </a>`,
      )}
    </div>
  </div>
  ${menu(
    html`<button class="face" type="button" aria-label="Your account" aria-haspopup="menu" aria-expanded="false" data-menu-open>${face(me, 38)}</button>`,
    [
      { label: "Profile", icon: "user", href: "customer.html" },
      { label: "Settings", icon: "settings", href: "settings.html" },
      { label: "Help", icon: "help", href: "help.html" },
      "-",
      { label: "Sign out", icon: "logout", href: "sign-in.html" },
    ],
    { label: "Your account" },
  )}
</header>`;

const finder = html`<dialog class="finder-dialog" aria-label="Search pages" data-finder>
  <div class="with-icon">
    ${icon("search", { size: 18 })}
    <input class="input" type="search" placeholder="Where do you want to go?" aria-label="Search pages" autocomplete="off" />
  </div>
  <div class="finder-list">
    ${[...navigation.flatMap(({ title, links }) => links.map((link) => ({ ...link, title }))), ...otherPages].map(
      (link) =>
        html`<a href="${link.page}.html">${icon(link.icon)}${link.label}<small>${link.title ?? "Page"}</small></a>`,
    )}
    <p hidden>No page has that name.</p>
  </div>
</dialog>`;

export const app = ({ title, about, body, name, nav = name }) =>
  document({
    title,
    about,
    body: html`<div class="shell">
        ${rail(nav)}
        <div class="rail-scrim" data-drawer-close></div>
        <div class="stage">
          ${topbar}
          <main class="page" id="main" tabindex="-1">${body}</main>
        </div>
      </div>
      ${finder}`,
  });
