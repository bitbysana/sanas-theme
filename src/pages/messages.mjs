import { icon } from "../lib/icons.mjs";
import { who } from "../data/people.mjs";
import { html, json } from "../lib/html.mjs";
import { button, face, iconButton, search } from "../components/index.mjs";

const talks = [
  [
    who.clara,
    2,
    "10:42",
    [
      "The winter photos are ready.",
      "me:Great! Can I see the blue one first?",
      "Of course. I made two versions, one with snow and one without.",
      "I like the one without snow more.",
    ],
  ],
  [
    who.bilal,
    1,
    "09:15",
    ["The checkout fix is live.", "me:Thank you. Did you test it on a phone?", "Yes, on three of them. All good."],
  ],
  [
    who.farah,
    0,
    "Yesterday",
    ["A customer asks if the Lagoon chair comes in green.", "me:Not yet, but it will in spring."],
  ],
  [who.idris, 0, "Yesterday", ["The new shelves arrive on Thursday.", "me:Perfect, I will tell the team."]],
  [who.june, 0, "Monday", ["Can we move our call to 3 pm?", "me:Sure, see you then."]],
  [who.dev, 0, "Sunday", ["I shared the November numbers with you.", "me:They look really good. Thank you!"]],
];

const plain = (line) => line.replace(/^me:/, "");

const data = Object.fromEntries(
  talks.map(([someone, , , lines]) => [
    someone.id,
    {
      name: someone.name,
      role: someone.role,
      lines: lines.map((line) => ({ mine: line.startsWith("me:"), text: plain(line) })),
    },
  ]),
);

export default {
  title: "Messages",
  body: html`
    <section class="card inbox" data-inbox='${json(data)}'>
      <div class="threads">
        <header class="stack tight">
          <h1>Messages</h1>
          ${search("Search messages", "data-talk-search")}
        </header>
        <ul>
          ${talks.map(
            ([someone, unread, time, lines]) =>
              html`<li>
                <button type="button" data-talk="${someone.id}">
                  ${face(someone, 44)}
                  <span class="grow">
                    <span class="row between"><span class="strong truncate">${someone.name}</span><span class="small faint">${time}</span></span>
                    <span class="row between"><span class="small truncate grow">${plain(lines.at(-1))}</span>${unread > 0 && html`<span class="unread">${unread}<span class="sr"> unread</span></span>`}</span>
                  </span>
                </button>
              </li>`,
          )}
        </ul>
      </div>
      <div class="talk">
        <header>
          ${iconButton("back", "Back to all messages", { attrs: "data-talk-back" })}
          <img class="face" style="--face: 42px" src="images/avatars/clara.svg" alt="" width="42" height="42" data-talk-face />
          <div class="grow">
            <h2 class="truncate" data-talk-name></h2>
            <p class="small faint truncate" data-talk-role></p>
          </div>
          ${iconButton("phone", "Call", { attrs: 'data-toast="Calling"' })}
          ${iconButton("info", "Customer details", { href: "customer.html" })}
        </header>
        <div class="talk-log" tabindex="0" role="log" aria-label="Conversation"></div>
        <form class="composer">
          ${iconButton("clip", "Attach a file", { attrs: 'data-toast="Choose a file to attach"' })}
          <input class="input" name="message" placeholder="Write a message" aria-label="Message" autocomplete="off" />
          ${button(icon("send"), { look: "solid", type: "submit", attrs: 'aria-label="Send"' })}
        </form>
      </div>
    </section>
  `,
};
