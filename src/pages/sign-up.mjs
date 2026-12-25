import { html } from "../lib/html.mjs";
import { button, choice, field } from "../components/index.mjs";

export default {
  title: "Sign up",
  layout: "focus",
  body: html`<form class="focus-form" data-form="Account created" data-next="welcome.html">
    <div class="stack snug">
      <h1>Create your account</h1>
      <p>Free for one person, for as long as you like.</p>
    </div>
    ${field("Full name", { required: true, before: "user", attrs: 'autocomplete="name"' })}
    ${field("Email", { type: "email", required: true, before: "mail", placeholder: "you@example.com", attrs: 'autocomplete="email"' })}
    ${field("Password", { type: "password", required: true, before: "lock", hint: "At least 10 characters", attrs: 'minlength="10" autocomplete="new-password"' })}
    <div>${choice("I agree to the terms and the privacy policy", { name: "terms", attrs: "required" })}</div>
    ${button("Create account", { look: "solid", type: "submit", className: "full" })}
    <p>Already have an account? <a class="link" href="sign-in.html">Sign in</a></p>
  </form>`,
};
