import { state } from "./state.js";
import { load } from "./storage.js";
import { addItem } from "./cart.js";
import { render } from "./ui.js";

const form = document.getElementById("item-form");

function init() {
  state.cart = load();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);

  if (!name || price <= 0 || quantity <= 0) {
    alert("Please enter valid data");
    return;
  }

  addItem({ name, price, quantity });

  form.reset();
  render();
});

init();