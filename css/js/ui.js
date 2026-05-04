import { state } from "./state.js";
import { removeItem } from "./cart.js";
import { calculateTotal } from "./utils.js";

const list = document.getElementById("cart-list");
const totalDisplay = document.getElementById("total");

export function render() {
  list.innerHTML = "";

  state.cart.forEach((item, index) => {
    const li = document.createElement("li");

    li.textContent = `${item.name} - $${item.price} x ${item.quantity}`;

    const btn = document.createElement("button");
    btn.textContent = "Remove";

    btn.addEventListener("click", () => {
      removeItem(index);
      render();
    });

    li.appendChild(btn);
    list.appendChild(li);
  });

  totalDisplay.textContent = `Total: $${calculateTotal(state.cart)}`;
}