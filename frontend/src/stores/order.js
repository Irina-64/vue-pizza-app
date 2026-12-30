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
  if (quantity === 0 && index >= 0) {
    items.splice(index, 1);
  } else if (index >= 0) {
    items[index].quantity = quantity;
  } else if (quantity > 0) {
    items.push({ [key]: id, quantity });
  }
}

export function newAddress() {
  return { name: "", street: "", building: "", flat: "", comment: "" };
}

export function restoreDelivery(order, addresses) {
  const { address, addressId } = order;
  if (!address) return { addressId: null, address: null };
  const saved = addresses.find((item) => item.id === addressId);
  const copy = newAddress();
  const fields = Object.keys(copy);
  for (const field of fields) copy[field] = address[field] ?? "";
  if (saved && fields.every((field) => (saved[field] ?? "") === copy[field])) {
    return { addressId: saved.id, address: null };
  }
  return { addressId: null, address: copy };
}
