function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function describePizza(pizza, data) {
  const dough = data.doughs.find((item) => item.id === pizza.doughId);
  const sauce = data.sauces.find((item) => item.id === pizza.sauceId);
  const size = data.sizes.find((item) => item.id === pizza.sizeId);
  const fillings = pizza.ingredients.map(({ ingredientId, quantity }) => ({
    ...data.ingredients.find((item) => item.id === ingredientId),
    quantity,
  }));
  const price =
    (dough.price + sauce.price + subtotal(fillings)) * size.multiplier;
  return { dough, sauce, size, fillings, price };
}

export function describeOrder(order, data) {
  const pizzas = order.pizzas.map((pizza) => ({
    ...pizza,
    ...describePizza(pizza, data),
  }));
  const extras = data.misc.map((item) => ({
    ...item,
    quantity: order.misc.find((line) => line.miscId === item.id)?.quantity ?? 0,
  }));
  return { pizzas, extras, total: subtotal(pizzas) + subtotal(extras) };
}

// Фиксируем цены и состав один раз, когда заказ попадает в историю.
export function captureOrder(order, data) {
  const { pizzas, extras } = describeOrder(order, data);
  let nextLine = 1;
  return {
    ...order,
    address: order.address ? { ...order.address } : null,
    pizzas: pizzas.map((line, position) => ({
      ...line,
      id: line.id ?? "local-" + nextLine++,
      price: order.pizzas[position].price ?? line.price,
      dough: { ...line.dough },
      sauce: { ...line.sauce },
      size: { ...line.size },
      ingredients: line.ingredients.map((item) => ({ ...item })),
    })),
    misc: extras
      .filter((item) => item.quantity > 0)
      .map((item) => ({
        ...item,
        miscId: item.id,
        price:
          order.misc.find((line) => line.miscId === item.id)?.price ??
          item.price,
      })),
  };
}

export function historyEntry(order) {
  return {
    ...order,
    extras: order.misc,
    total: subtotal(order.pizzas) + subtotal(order.misc),
  };
}
