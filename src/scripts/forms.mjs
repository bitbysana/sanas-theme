import { $, $$, make, on, toast } from "./dom.mjs";

const problem = (input) => {
  const { validity, minLength, dataset } = input;
  const match = dataset.match && $(`#${dataset.match}`);

  if (validity.valueMissing) return input.type === "checkbox" ? "Please tick this box." : "Please fill this in.";
  if (validity.typeMismatch) return "Please check this address.";
  if (validity.tooShort) return `Use at least ${minLength} characters.`;
  if (validity.patternMismatch) return dataset.patternNote ?? "Please check this value.";
  if (match && match.value !== input.value) return "The two passwords are different.";
  return "";
};

const check = (input) => {
  const text = problem(input);
  const holder = input.closest(".field") ?? input.closest("label").parentElement;
  const id = `${input.id || input.name}-error`;

  holder.querySelector(".error")?.remove();
  input.setAttribute("aria-invalid", Boolean(text));
  input.removeAttribute("aria-errormessage");
  if (!text) return true;

  const error = make("p", "error", text);
  error.id = id;
  input.setAttribute("aria-errormessage", id);
  holder.append(error);
  return false;
};

$$("form[data-form]").forEach((form) => {
  const inputs = $$("input, select, textarea", form);
  form.noValidate = true;

  form.addEventListener("input", ({ target }) => {
    if (target.getAttribute("aria-invalid") === "true") check(target);
  });

  form.addEventListener("focusout", ({ target, relatedTarget }) => {
    if (relatedTarget?.closest("button")) return;
    if (inputs.includes(target) && target.type !== "checkbox" && target.value) check(target);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const wrong = inputs.filter((input) => !input.closest("[hidden]") && !check(input));
    if (wrong.length) return wrong[0].focus();

    const button = $('[type="submit"]', form);
    button.disabled = true;
    button.dataset.busy = "";

    setTimeout(() => {
      button.disabled = false;
      delete button.dataset.busy;
      if (form.dataset.next) return location.assign(form.dataset.next);

      form.closest("dialog")?.close();
      if ("reset" in form.dataset) form.reset();
      toast(form.dataset.form);
    }, 700);
  });
});

on("click", "[data-reveal]", (button) => {
  const input = $(`#${button.dataset.reveal}`);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  button.setAttribute("aria-pressed", show);
  button.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

const flow = $("[data-flow]");

if (flow) {
  const panels = $$("[data-step-panel]", flow);
  const dots = $$(".steps li", flow);
  const back = $("[data-flow-back]", flow);
  const next = $("[data-flow-next]", flow);

  let step = 0;

  const show = (index) => {
    step = index;
    panels.forEach((panel, i) => (panel.hidden = i !== step));
    dots.forEach((dot, i) => dot.classList.toggle("done", i <= step));
    back.hidden = step === 0;
    next.textContent = step === panels.length - 1 ? "Open my workspace" : "Continue";
    $("[data-flow-label]", flow).textContent = `Step ${step + 1} of ${panels.length}`;
  };

  back.addEventListener("click", () => show(step - 1));

  next.addEventListener("click", () => {
    const wrong = $$("[required]", panels[step]).filter((input) => !check(input));
    if (wrong.length) return wrong[0].focus();
    if (step === panels.length - 1) return location.assign("index.html");

    show(step + 1);
    $("h1", panels[step]).focus();
  });

  show(0);
}
