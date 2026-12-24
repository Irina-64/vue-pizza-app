export function pizzaRecipe({ name, doughId, sizeId, sauceId, ingredients }) {
  return {
    name: name.trim(),
    doughId,
    sizeId,
    sauceId,
    ingredients: ingredients.map((item) => ({ ...item })),
  };
}

export function changeQuantity(items, key, id, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 0) return;
  const index = items.findIndex((item) => item[key] === id);
  if (quantity === 0) {
    if (index >= 0) items.splice(index, 1);
  } else if (index === -1) {
    items.push({ [key]: id, quantity });
  } else {
    items[index].quantity = quantity;
  }
}

export function newAddress() {
  return { name: "", street: "", building: "", flat: "", comment: "" };
}
