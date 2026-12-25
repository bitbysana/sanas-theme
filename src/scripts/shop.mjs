import { $, $$, on, toast } from "./dom.mjs";

const money = (value) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const cart = $("[data-cart]");

const paintCart = () => {
  if (!cart) return;
  const items = $$("[data-price]", cart);
  let sum = 0;

  items.forEach((item) => {
    const line = Number(item.dataset.price) * Number($("output", item).textContent);
    $("[data-line]", item).textContent = money(line);
    sum += line;
  });

  const off = cart.dataset.off ? sum * 0.1 : 0;
  const delivery = sum && sum - off < 150 ? 6 : 0;

  $("[data-sum]", cart).textContent = money(sum);
  $("[data-saving]", cart).textContent = off ? `-${money(off)}` : money(0);
  $("[data-delivery]", cart).textContent = delivery ? money(delivery) : "Free";
  $("[data-total]", cart).textContent = money(sum - off + delivery);
  $("[data-cart-full]", cart).hidden = !items.length;
  $("[data-cart-empty]", cart).hidden = items.length > 0;
};

on("click", "[data-step]", (button) => {
  const box = button.closest("[data-stepper]");
  const output = $("output", box);
  const next = Number(output.textContent) + Number(button.dataset.step);

  output.textContent = Math.min(99, Math.max(1, next));
  paintCart();
});

on("click", "[data-remove]", (button) => {
  button.closest("[data-price]").remove();
  paintCart();
  toast("Removed from your cart");
});

$("[data-code]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const right = new FormData(event.target).get("code").trim().toUpperCase() === "SANA10";

  if (right) cart.dataset.off = "10";
  paintCart();
  toast(right ? "10% off added" : "That code does not work");
});

$$("[data-filter]").forEach((group) =>
  group.addEventListener("click", ({ target }) => {
    const button = target.closest("button");
    if (!button) return;

    $$("button", group).forEach((item) => item.setAttribute("aria-pressed", item === button));
    $$("[data-kind]").forEach((card) => {
      card.hidden = button.dataset.value !== "" && card.dataset.kind !== button.dataset.value;
    });
  }),
);

$("[data-billing]")?.addEventListener("click", ({ target }) => {
  const button = target.closest("button");
  if (!button) return;

  $$("[data-billing] button").forEach((item) => item.setAttribute("aria-pressed", item === button));
  $$("[data-monthly]").forEach((price) => (price.textContent = `$${price.dataset[button.dataset.value]}`));
});

paintCart();
