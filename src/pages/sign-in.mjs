import { html } from "../lib/html.mjs";
import { button, choice, field } from "../components/index.mjs";

export default {
  title: "Sign in",
  layout: "focus",
  body: html`<form class="focus-form" data-form="Welcome back" data-next="index.html">
    <div class="stack snug">
      <h1>Welcome back</h1>
      <p>Sign in to see what happened in your shop.</p>
    </div>
    ${field("Email", { type: "email", required: true, before: "mail", placeholder: "you@example.com", attrs: 'autocomplete="email"' })}
    ${field("Password", { type: "password", required: true, before: "lock", attrs: 'autocomplete="current-password"' })}
    <div class="row between wrap">
      ${choice("Keep me signed in", { checked: true })}
      <a class="link" href="reset-password.html">Forgot password?</a>
    </div>
    ${button("Sign in", { look: "solid", type: "submit", className: "full" })}
    <p class="or">or</p>
    ${button("Send me a sign-in link", { before: "mail", className: "full", attrs: 'data-toast="Link sent, check your email"' })}
    <p>New here? <a class="link" href="sign-up.html">Create an account</a></p>
  </form>`,
};
