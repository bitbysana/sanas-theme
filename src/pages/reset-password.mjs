import { html } from "../lib/html.mjs";
import { button, field } from "../components/index.mjs";

export default {
  title: "Reset password",
  layout: "focus",
  body: html`<form class="focus-form" data-form="Check your email for the link" data-reset>
    <div class="stack snug">
      <h1>Forgot your password?</h1>
      <p>Enter your email and we send you a link to choose a new one.</p>
    </div>
    ${field("Email", { type: "email", required: true, before: "mail", placeholder: "you@example.com", attrs: 'autocomplete="email"' })}
    ${button("Send link", { look: "solid", type: "submit", className: "full" })}
    <p><a class="link" href="sign-in.html">Back to sign in</a></p>
  </form>`,
};
