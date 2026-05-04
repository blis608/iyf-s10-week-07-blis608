import { state } from "./state.js";
import { save } from "./storage.js";

export function addItem(item) {
  state.cart.push(item);
  save(state.cart);
}

export function removeItem(index) {
  state.cart.splice(index, 1);
  save(state.cart);
}